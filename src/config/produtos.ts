// Em: src/config/produtos.ts

import type { Produto } from "@/types/produtos";

// A CORREÇÃO ESTÁ AQUI: Adicionamos a palavra "export"
export const produtosCadastrados: Produto[] = [
  {
    nome: "Camisa Hot Dogueres",
    tipo: "Loja Solidária",
    status: "Ativo",
    observacao: "Produto usado no checkout atual para o primeiro teste de compra.",
    destaque: "Checkout atual",
  },
  {
    nome: "Livro Hot Dogueres",
    tipo: "Livro / Produto Solidário",
    status: "Em preparação",
    observacao: "Produto editorial para contar a história, fortalecer a marca e gerar arrecadação para o projeto.",
    destaque: "Adicionar ao site",
  },
  {
    nome: "Ingressos Colecionáveis 2027",
    tipo: "Área do Colecionador",
    status: "Em preparação",
    observacao: "Coleção com ingressos oficiais para apoiadores, membros e colecionadores.",
    destaque: "Coleção especial",
  },
  {
    nome: "Kit Alimentação",
    tipo: "Doação Solidária",
    status: "Em preparação",
    observacao: "Kit voltado para arrecadação de alimentos e apoio às ações sociais da Hot Dogueres.",
    destaque: "Impacto social",
  },
  {
    nome: "Kit Ração",
    tipo: "Doação Animal",
    status: "Em preparação",
    observacao: "Kit para apoiar animais em situação de vulnerabilidade com compra ou doação de ração.",
    destaque: "Projeto ração",
  },
  {
    nome: "Clube de Membros",
    tipo: "Assinatura",
    status: "Em preparação",
    observacao: "Planos para apoiadores recorrentes, com benefícios, bastidores e acesso futuro à área online.",
    destaque: "Receita recorrente",
  },
  {
    nome: "Programa de Parceiros Empresa",
    tipo: "Assinatura Empresarial",
    status: "Planejado",
    observacao: "Plano mensal para empresas parceiras, com contribuição recorrente entre R$ 8.000 e R$ 10.000 por mês.",
    destaque: "Parceria mensal",
  },
  {
    nome: "Projeto Ração",
    tipo: "Campanha Permanente",
    status: "Planejado",
    observacao: "Campanha fixa para arrecadar, comprar e distribuir ração através das ações da Hot Dogueres.",
    destaque: "Nova área no site",
  },
];
