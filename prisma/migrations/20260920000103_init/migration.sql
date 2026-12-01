-- Migration: Correção e consolidação do schema Hot Dogueres
-- Data: 2026-12-01
-- Objetivo: alinhar o banco com o código atual (webhook, preference, assinatura, colecionador)

-- Habilita extensão UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enum para categoria de livros (mantido caso seja usado futuramente)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'CategoriaLivro') THEN
        CREATE TYPE "CategoriaLivro" AS ENUM ('JORNADA_HOT_DOGUERES', 'INFANTIL', 'INFANTO_JUVENIL');
    END IF;
END
$$;

-- ============================================================
-- 1. LIMPEZA DE TABELAS DUPLICADAS/LEGADAS
-- ============================================================
-- Remove primeiro as tabelas que têm foreign keys para outras
DROP TABLE IF EXISTS "pagamentos" CASCADE;
DROP TABLE IF EXISTS "compras_ingressos" CASCADE;
DROP TABLE IF EXISTS "usuarios_colecao" CASCADE;
DROP TABLE IF EXISTS "colecao_usuario" CASCADE;
DROP TABLE IF EXISTS "usuario_colecao" CASCADE;
DROP TABLE IF EXISTS "pedidos_camisa" CASCADE;
DROP TABLE IF EXISTS "camisa_tamanhos" CASCADE;
DROP TABLE IF EXISTS "camisas" CASCADE;
DROP TABLE IF EXISTS "membros_clube" CASCADE;
DROP TABLE IF EXISTS "planos_clube" CASCADE;
DROP TABLE IF EXISTS "pedidos_kit_alimentacao" CASCADE;
DROP TABLE IF EXISTS "kits_alimentacao" CASCADE;
DROP TABLE IF EXISTS "pedidos_livro" CASCADE;
DROP TABLE IF EXISTS "livros" CASCADE;
DROP TABLE IF EXISTS "lotes" CASCADE;
DROP TABLE IF EXISTS "modelos_ingresso" CASCADE;
DROP TABLE IF EXISTS "ingressos" CASCADE;
DROP TABLE IF EXISTS "vendas" CASCADE;
DROP TABLE IF EXISTS "notificacoes" CASCADE;
DROP TABLE IF EXISTS "compras" CASCADE;
DROP TABLE IF EXISTS "users" CASCADE;

-- ============================================================
-- 2. TABELAS BASE (mantidas ou criadas se não existirem)
-- ============================================================

-- Tabela de usuários (mantida para futura autenticação integrada)
CREATE TABLE IF NOT EXISTS "usuarios" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "auth_id" UUID,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telefone" TEXT,
    "cpf" TEXT,
    "avatar_url" TEXT,
    "tipo" TEXT DEFAULT 'comprador',
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "usuarios_auth_id_key" ON "usuarios"("auth_id");
CREATE UNIQUE INDEX IF NOT EXISTS "usuarios_email_key" ON "usuarios"("email");
CREATE UNIQUE INDEX IF NOT EXISTS "usuarios_cpf_key" ON "usuarios"("cpf");

-- Tabela de eventos (mantida para futura gestão de eventos)
CREATE TABLE IF NOT EXISTS "eventos" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nome" TEXT NOT NULL,
    "descricao" TEXT,
    "data_evento" TIMESTAMPTZ(6) NOT NULL,
    "local" TEXT NOT NULL,
    "endereco" TEXT,
    "cidade" TEXT DEFAULT 'Aracaju',
    "estado" TEXT DEFAULT 'SE',
    "imagem_url" TEXT,
    "capacidade" INTEGER DEFAULT 0,
    "status" TEXT DEFAULT 'ativo',
    "organizador_id" UUID,
    "acao_solidaria" TEXT,
    "total_ingressos" INTEGER,
    "hora_evento" TIME(6),
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "eventos_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "idx_eventos_data" ON "eventos"("data_evento");

ALTER TABLE "eventos"
DROP CONSTRAINT IF EXISTS "eventos_organizador_id_fkey";

ALTER TABLE "eventos"
ADD CONSTRAINT "eventos_organizador_id_fkey"
FOREIGN KEY ("organizador_id") REFERENCES "usuarios"("id")
ON DELETE NO ACTION ON UPDATE NO ACTION;

-- ============================================================
-- 3. TABELAS ATIVAS DO SISTEMA ATUAL
-- ============================================================

-- Pessoas (usada em pedidos, clube de membros e colecionador)
CREATE TABLE IF NOT EXISTS "pessoas" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "whatsapp" TEXT,
    "origem" TEXT DEFAULT 'site',
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pessoas_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "pessoas_email_key" ON "pessoas"("email");

-- Pedidos (tabela central de vendas - alinhada com webhook e preference)
CREATE TABLE IF NOT EXISTS "pedidos" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "external_reference" TEXT NOT NULL,
    "mercado_pago_preference_id" TEXT,
    "mercado_pago_init_point" TEXT,
    "mercado_pago_payment_id" TEXT,
    "payment_id" TEXT,
    "status" TEXT NOT NULL DEFAULT 'aguardando_pagamento',
    "tipo" TEXT,
    "categoria" TEXT,
    "plano" TEXT,
    "produto" TEXT,
    "nome_comprador" TEXT,
    "email_comprador" TEXT,
    "whatsapp" TEXT,
    "cpf" TEXT,
    "cpf_comprador" TEXT,
    "quantidade" INTEGER NOT NULL DEFAULT 1,
    "valor_unitario" DECIMAL NOT NULL DEFAULT 0,
    "valor_frete" DECIMAL NOT NULL DEFAULT 0,
    "total_produtos" DECIMAL NOT NULL DEFAULT 0,
    "total_pedido" DECIMAL NOT NULL DEFAULT 0,
    "tamanho" TEXT,
    "cep" TEXT,
    "modalidade_entrega" TEXT,
    "retirada_no_local" BOOLEAN DEFAULT false,
    "servico_frete" TEXT,
    "prazo_frete" TEXT,
    "forma_entrega" TEXT DEFAULT 'retirada',
    "endereco_entrega" JSONB,
    "metadata" JSONB,
    "mercado_pago_metadata" JSONB,
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pedidos_pkey" PRIMARY KEY ("id")
);

-- Adiciona colunas que podem estar faltando em bancos já existentes
ALTER TABLE "pedidos"
ADD COLUMN IF NOT EXISTS "mercado_pago_preference_id" TEXT,
ADD COLUMN IF NOT EXISTS "mercado_pago_init_point" TEXT,
ADD COLUMN IF NOT EXISTS "mercado_pago_payment_id" TEXT,
ADD COLUMN IF NOT EXISTS "payment_id" TEXT,
ADD COLUMN IF NOT EXISTS "plano" TEXT,
ADD COLUMN IF NOT EXISTS "cpf" TEXT,
ADD COLUMN IF NOT EXISTS "cpf_comprador" TEXT,
ADD COLUMN IF NOT EXISTS "modalidade_entrega" TEXT,
ADD COLUMN IF NOT EXISTS "retirada_no_local" BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS "servico_frete" TEXT,
ADD COLUMN IF NOT EXISTS "prazo_frete" TEXT,
ADD COLUMN IF NOT EXISTS "forma_entrega" TEXT DEFAULT 'retirada',
ADD COLUMN IF NOT EXISTS "endereco_entrega" JSONB,
ADD COLUMN IF NOT EXISTS "metadata" JSONB,
ADD COLUMN IF NOT EXISTS "mercado_pago_metadata" JSONB;

CREATE UNIQUE INDEX IF NOT EXISTS "pedidos_external_reference_key" ON "pedidos"("external_reference");
CREATE INDEX IF NOT EXISTS "pedidos_created_at_idx" ON "pedidos"("created_at" DESC);
CREATE INDEX IF NOT EXISTS "pedidos_external_reference_idx" ON "pedidos"("external_reference");
CREATE INDEX IF NOT EXISTS "pedidos_status_idx" ON "pedidos"("status");
CREATE INDEX IF NOT EXISTS "pedidos_payment_id_idx" ON "pedidos"("payment_id");
CREATE INDEX IF NOT EXISTS "pedidos_email_comprador_idx" ON "pedidos"("email_comprador");

-- Clube de Membros
CREATE TABLE IF NOT EXISTS "clube_membros" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "pessoa_id" UUID NOT NULL,
    "plano" TEXT NOT NULL,
    "valor" DECIMAL(10,2) NOT NULL,
    "periodicidade" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'iniciando',
    "mercado_pago_preapproval_id" TEXT,
    "mercado_pago_init_point" TEXT,
    "external_reference" TEXT,
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "clube_membros_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "clube_membros"
DROP CONSTRAINT IF EXISTS "clube_membros_pessoa_id_fkey";

ALTER TABLE "clube_membros"
ADD CONSTRAINT "clube_membros_pessoa_id_fkey"
FOREIGN KEY ("pessoa_id") REFERENCES "pessoas"("id")
ON DELETE CASCADE ON UPDATE NO ACTION;

CREATE UNIQUE INDEX IF NOT EXISTS "clube_membros_external_reference_key" ON "clube_membros"("external_reference");
CREATE INDEX IF NOT EXISTS "idx_clube_membros_pessoa_id" ON "clube_membros"("pessoa_id");
CREATE INDEX IF NOT EXISTS "idx_clube_membros_plano" ON "clube_membros"("plano");
CREATE INDEX IF NOT EXISTS "idx_clube_membros_status" ON "clube_membros"("status");
CREATE INDEX IF NOT EXISTS "idx_clube_membros_preapproval" ON "clube_membros"("mercado_pago_preapproval_id");

-- Colecionador: pastas
CREATE TABLE IF NOT EXISTS "colecionador_pastas" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "cpf" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT,
    "telefone" TEXT,
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "colecionador_pastas_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "colecionador_pastas_cpf_key" ON "colecionador_pastas"("cpf");
CREATE INDEX IF NOT EXISTS "colecionador_pastas_email_idx" ON "colecionador_pastas"("email");

-- Colecionador: ingressos
CREATE TABLE IF NOT EXISTS "colecionador_ingressos" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "pasta_id" UUID NOT NULL,
    "ingresso_id" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "descricao" TEXT,
    "imagem" TEXT,
    "tag" TEXT,
    "especial" BOOLEAN DEFAULT false,
    "quantidade" INTEGER DEFAULT 1,
    "status" TEXT DEFAULT 'aprovado',
    "nome_eternizado" TEXT,
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "colecionador_ingressos_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "colecionador_ingressos"
DROP CONSTRAINT IF EXISTS "colecionador_ingressos_pasta_id_fkey";

ALTER TABLE "colecionador_ingressos"
ADD CONSTRAINT "colecionador_ingressos_pasta_id_fkey"
FOREIGN KEY ("pasta_id") REFERENCES "colecionador_pastas"("id")
ON DELETE CASCADE ON UPDATE NO ACTION;

CREATE INDEX IF NOT EXISTS "colecionador_ingressos_pasta_idx" ON "colecionador_ingressos"("pasta_id");
CREATE INDEX IF NOT EXISTS "colecionador_ingressos_ingresso_idx" ON "colecionador_ingressos"("ingresso_id");

-- ============================================================
-- 4. FUNÇÃO DE ATUALIZAÇÃO AUTOMÁTICA DO updated_at
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para atualizar updated_at automaticamente
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trg_usuarios_updated_at') THEN
        CREATE TRIGGER trg_usuarios_updated_at
        BEFORE UPDATE ON "usuarios"
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trg_eventos_updated_at') THEN
        CREATE TRIGGER trg_eventos_updated_at
        BEFORE UPDATE ON "eventos"
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trg_pessoas_updated_at') THEN
        CREATE TRIGGER trg_pessoas_updated_at
        BEFORE UPDATE ON "pessoas"
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trg_pedidos_updated_at') THEN
        CREATE TRIGGER trg_pedidos_updated_at
        BEFORE UPDATE ON "pedidos"
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trg_clube_membros_updated_at') THEN
        CREATE TRIGGER trg_clube_membros_updated_at
        BEFORE UPDATE ON "clube_membros"
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trg_colecionador_pastas_updated_at') THEN
        CREATE TRIGGER trg_colecionador_pastas_updated_at
        BEFORE UPDATE ON "colecionador_pastas"
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'trg_colecionador_ingressos_updated_at') THEN
        CREATE TRIGGER trg_colecionador_ingressos_updated_at
        BEFORE UPDATE ON "colecionador_ingressos"
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
END
$$;
