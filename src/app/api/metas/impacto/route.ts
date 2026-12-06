import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const META_INGRESSOS = 102000;
const META_ALIMENTOS_KG = 106000;

const STATUS_PAGOS = [
  "pago",
  "approved",
  "aprovado",
  "confirmado",
  "concluido",
  "concluído",
  "paid",
];

type PedidoBanco = Record<string, unknown>;

type MetadataPedido = Record<string, unknown>;

type ResumoIngressos = {
  vendidos: number;
  comuns: number;
  fixos: number;
  eventos: number;
  eternizados: number;
  arquivos: number;
  projetoRevela: number;
  outros: number;
};

type ResumoAlimentos = {
  ingressosKg: number;
  kitsKg: number;
  membrosKg: number;
  outrosKg: number;
};

function textoSeguro(valor: unknown, padrao = "") {
  if (typeof valor === "string") {
    return valor.trim();
  }

  if (typeof valor === "number" && Number.isFinite(valor)) {
    return String(valor);
  }

  if (typeof valor === "boolean") {
    return valor ? "true" : "false";
  }

  return padrao;
}

function numeroSeguro(valor: unknown, padrao = 0) {
  if (typeof valor === "number" && Number.isFinite(valor)) {
    return valor;
  }

  if (typeof valor === "string") {
    const numero = Number(valor.replace(",", "."));

    if (Number.isFinite(numero)) {
      return numero;
    }
  }

  return padrao;
}

function inteiroSeguro(valor: unknown, padrao = 0) {
  const numero = Math.floor(numeroSeguro(valor, padrao));

  if (!Number.isFinite(numero) || numero < 0) {
    return padrao;
  }

  return numero;
}

function normalizarTexto(valor: unknown) {
  return textoSeguro(valor)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function booleanoSeguro(valor: unknown) {
  if (typeof valor === "boolean") {
    return valor;
  }

  if (typeof valor === "number") {
    return valor === 1;
  }

  const texto = normalizarTexto(valor);

  return (
    texto === "sim" ||
    texto === "true" ||
    texto === "1" ||
    texto === "yes" ||
    texto === "s"
  );
}

function limitarPercentual(valor: number) {
  if (!Number.isFinite(valor)) {
    return 0;
  }

  return Math.min(Math.max(valor, 0), 100);
}

function calcularPercentual(valorAtual: number, meta: number) {
  if (!Number.isFinite(valorAtual) || !Number.isFinite(meta) || meta <= 0) {
    return 0;
  }

  return limitarPercentual((valorAtual / meta) * 100);
}

function transformarErroEmTexto(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "object" && error !== null) {
    return JSON.stringify(error);
  }

  return String(error);
}

function obterMetadata(pedido: PedidoBanco): MetadataPedido {
  const metadata = pedido.metadata;

  if (!metadata) {
    return {};
  }

  if (typeof metadata === "object" && metadata !== null) {
    return metadata as MetadataPedido;
  }

  if (typeof metadata === "string") {
    try {
      const parsed = JSON.parse(metadata);

      if (typeof parsed === "object" && parsed !== null) {
        return parsed as MetadataPedido;
      }
    } catch {
      return {};
    }
  }

  return {};
}

function primeiroNumeroPositivo(...valores: unknown[]) {
  for (const valor of valores) {
    const numero = numeroSeguro(valor);

    if (numero > 0) {
      return numero;
    }
  }

  return 0;
}

function montarTextoBusca(pedido: PedidoBanco, metadata: MetadataPedido) {
  return normalizarTexto(
    [
      pedido.tipo,
      pedido.categoria,
      pedido.produto,
      pedido.titulo,
      pedido.nome_produto,
      pedido.nome_evento,
      pedido.evento_id,
      pedido.ingresso_modelo_id,
      pedido.plano,
      pedido.external_reference,

      metadata.tipo,
      metadata.categoria,
      metadata.produto,
      metadata.produto_id,
      metadata.produtoId,
      metadata.titulo,
      metadata.descricao,

      metadata.evento_id,
      metadata.eventoId,
      metadata.nome_evento,
      metadata.nomeEvento,

      metadata.ingresso_modelo_id,
      metadata.ingressoModeloId,

      metadata.plano,
      metadata.projeto,
      metadata.origem,
      metadata.external_reference,
      metadata.externalReference,
    ]
      .map((item) => textoSeguro(item))
      .filter(Boolean)
      .join(" "),
  );
}

function statusEstaPago(pedido: PedidoBanco) {
  const status = normalizarTexto(pedido.status);

  return STATUS_PAGOS.some((statusPago) => normalizarTexto(statusPago) === status);
}

function ehProjetoRevela(textoBusca: string, metadata: MetadataPedido) {
  const projeto = normalizarTexto(metadata.projeto);
  const origem = normalizarTexto(metadata.origem);
  const eventoId = normalizarTexto(metadata.evento_id || metadata.eventoId);
  const produtoId = normalizarTexto(metadata.produto_id || metadata.produtoId);

  return (
    textoBusca.includes("projeto revela") ||
    textoBusca.includes("projeto-revela") ||
    projeto.includes("projeto revela") ||
    projeto.includes("projeto-revela") ||
    origem.includes("projeto revela") ||
    origem.includes("projeto-revela") ||
    eventoId.includes("projeto-revela") ||
    eventoId.includes("projeto revela") ||
    produtoId.includes("projeto-revela") ||
    produtoId.includes("projeto revela")
  );
}

function ehCotaProjetoRevela(textoBusca: string, metadata: MetadataPedido) {
  const tipo = normalizarTexto(metadata.tipo);
  const categoria = normalizarTexto(metadata.categoria);
  const produtoId = normalizarTexto(metadata.produto_id || metadata.produtoId);

  return (
    ehProjetoRevela(textoBusca, metadata) &&
    (textoBusca.includes("cota") ||
      textoBusca.includes("patrocinio") ||
      textoBusca.includes("patrocínio") ||
      tipo === "cota" ||
      tipo.includes("cota") ||
      categoria.includes("cota") ||
      produtoId.includes("cota"))
  );
}

function ehIngressoProjetoRevela(textoBusca: string, metadata: MetadataPedido) {
  const tipo = normalizarTexto(metadata.tipo);
  const categoria = normalizarTexto(metadata.categoria);
  const produtoId = normalizarTexto(metadata.produto_id || metadata.produtoId);

  return (
    ehProjetoRevela(textoBusca, metadata) &&
    !ehCotaProjetoRevela(textoBusca, metadata) &&
    (textoBusca.includes("ingresso") ||
      tipo === "ingresso" ||
      tipo.includes("ingresso") ||
      categoria.includes("ingresso") ||
      produtoId.includes("ingresso"))
  );
}

function ehPedidoDeRacao(textoBusca: string, metadata: MetadataPedido) {
  return (
    textoBusca.includes("racao") ||
    textoBusca.includes("ração") ||
    textoBusca.includes("pet") ||
    textoBusca.includes("animal") ||
    numeroSeguro(metadata.kg_racao) > 0 ||
    numeroSeguro(metadata.kgRacao) > 0 ||
    numeroSeguro(metadata.racao_kg) > 0 ||
    numeroSeguro(metadata.racaoKg) > 0
  );
}

function ehPedidoDeClube(textoBusca: string) {
  return (
    textoBusca.includes("clube") ||
    textoBusca.includes("clube_membro") ||
    textoBusca.includes("clube-membro") ||
    textoBusca.includes("membro")
  );
}

function ehPedidoDeKitAlimentacao(textoBusca: string) {
  return (
    textoBusca.includes("kit-alimento") ||
    textoBusca.includes("kit_alimento") ||
    textoBusca.includes("kit aliment") ||
    textoBusca.includes("alimentacao") ||
    textoBusca.includes("alimentação") ||
    textoBusca.includes("cesta") ||
    textoBusca.includes("alimento")
  );
}

function ehPedidoDeIngresso(textoBusca: string, metadata: MetadataPedido) {
  if (ehCotaProjetoRevela(textoBusca, metadata)) {
    return false;
  }

  if (ehIngressoProjetoRevela(textoBusca, metadata)) {
    return true;
  }

  return (
    textoBusca.includes("ingresso") ||
    textoBusca.includes("hot-dog-day") ||
    textoBusca.includes("hot dog day") ||
    textoBusca.includes("city quest") ||
    textoBusca.includes("evento")
  );
}

function ehIngressoArquivo(textoBusca: string) {
  return (
    textoBusca.includes("arquivo") ||
    textoBusca.includes("acervo") ||
    textoBusca.includes("historico") ||
    textoBusca.includes("histórico")
  );
}

function ehIngressoEvento(textoBusca: string) {
  return (
    textoBusca.includes("ingresso-evento") ||
    textoBusca.includes("ingresso_evento") ||
    textoBusca.includes("evento") ||
    textoBusca.includes("hot-dog-day") ||
    textoBusca.includes("hot dog day") ||
    textoBusca.includes("city quest")
  );
}

function ehIngressoFixo(textoBusca: string) {
  return (
    textoBusca.includes("ingresso-fixo") ||
    textoBusca.includes("ingresso_fixo") ||
    textoBusca.includes("fixo") ||
    textoBusca.includes("colecionavel") ||
    textoBusca.includes("colecionável") ||
    textoBusca.includes("ingresso-solidario-colecionavel") ||
    textoBusca.includes("ingresso solidario colecionavel")
  );
}

function obterQuantidadeTotalIngressos(
  pedido: PedidoBanco,
  metadata: MetadataPedido,
) {
  const quantidade = primeiroNumeroPositivo(
    pedido.quantidade,
    metadata.quantidade_total_compra,
    metadata.quantidadeTotalCompra,
    metadata.quantidade_total,
    metadata.quantidadeTotal,
    metadata.ingressos,
    metadata.quantidade,
  );

  return Math.max(1, inteiroSeguro(quantidade, 1));
}

function obterQuantidadeEternizada(
  textoBusca: string,
  quantidadeTotal: number,
  metadata: MetadataPedido,
) {
  const temSextoIngresso =
    booleanoSeguro(metadata.sexto_ingresso) ||
    booleanoSeguro(metadata.sextoIngresso);

  const temNomeEternizado =
    textoSeguro(metadata.nome_ingresso_eternizado) ||
    textoSeguro(metadata.nomeIngressoEternizado);

  if (temSextoIngresso || temNomeEternizado) {
    return Math.min(1, quantidadeTotal);
  }

  if (
    textoBusca.includes("eternizado") ||
    textoBusca.includes("eternizados") ||
    textoBusca.includes("6 ingresso") ||
    textoBusca.includes("6º ingresso") ||
    textoBusca.includes("sexto ingresso")
  ) {
    return quantidadeTotal;
  }

  return 0;
}

function obterKgAlimentosDoPedido(
  textoBusca: string,
  quantidadeTotalIngressos: number,
  quantidadeEternizada: number,
  metadata: MetadataPedido,
) {
  if (ehIngressoProjetoRevela(textoBusca, metadata)) {
    return 0;
  }

  const kgInformado = primeiroNumeroPositivo(
    metadata.kg_alimentos,
    metadata.kgAlimentos,
    metadata.alimentos_kg,
    metadata.alimentosKg,
    metadata.kg_total,
    metadata.kgTotal,
    metadata.kg,
  );

  if (kgInformado > 0) {
    return kgInformado;
  }

  if (ehPedidoDeIngresso(textoBusca, metadata)) {
    const ingressosComuns = Math.max(
      quantidadeTotalIngressos - quantidadeEternizada,
      0,
    );

    return ingressosComuns + quantidadeEternizada * 3;
  }

  return 0;
}

function somarResumoIngressos(pedido: PedidoBanco, resumo: ResumoIngressos) {
  const metadata = obterMetadata(pedido);
  const textoBusca = montarTextoBusca(pedido, metadata);

  if (!ehPedidoDeIngresso(textoBusca, metadata)) {
    return;
  }

  const quantidadeTotal = obterQuantidadeTotalIngressos(pedido, metadata);

  /*
    Regra especial — Projeto Hot Dogueres Revela:
    - Conta no termômetro geral de ingressos.
    - NÃO conta como alimento.
    - NÃO deve cair como Eternizados, mesmo que o produto/título tenha a palavra
      "eternizado" ou "colecionador".
    - Deve aparecer visualmente em "Outros ingressos".
  */
  if (ehIngressoProjetoRevela(textoBusca, metadata)) {
    resumo.vendidos += quantidadeTotal;
    resumo.comuns += quantidadeTotal;
    resumo.projetoRevela += quantidadeTotal;
    resumo.outros += quantidadeTotal;
    return;
  }

  const quantidadeEternizada = obterQuantidadeEternizada(
    textoBusca,
    quantidadeTotal,
    metadata,
  );

  const quantidadeComum = Math.max(quantidadeTotal - quantidadeEternizada, 0);

  resumo.vendidos += quantidadeTotal;
  resumo.eternizados += quantidadeEternizada;
  resumo.comuns += quantidadeComum;

  if (quantidadeComum <= 0) {
    return;
  }

  if (ehIngressoArquivo(textoBusca)) {
    resumo.arquivos += quantidadeComum;
    return;
  }

  if (ehIngressoEvento(textoBusca)) {
    resumo.eventos += quantidadeComum;
    return;
  }

  if (ehIngressoFixo(textoBusca)) {
    resumo.fixos += quantidadeComum;
    return;
  }

  resumo.outros += quantidadeComum;
}

function somarResumoAlimentos(pedido: PedidoBanco, resumo: ResumoAlimentos) {
  const metadata = obterMetadata(pedido);
  const textoBusca = montarTextoBusca(pedido, metadata);

  if (ehPedidoDeRacao(textoBusca, metadata)) {
    return;
  }

  if (ehIngressoProjetoRevela(textoBusca, metadata)) {
    return;
  }

  const quantidadeTotalIngressos = obterQuantidadeTotalIngressos(pedido, metadata);
  const quantidadeEternizada = obterQuantidadeEternizada(
    textoBusca,
    quantidadeTotalIngressos,
    metadata,
  );

  const kgAlimentos = obterKgAlimentosDoPedido(
    textoBusca,
    quantidadeTotalIngressos,
    quantidadeEternizada,
    metadata,
  );

  if (kgAlimentos <= 0) {
    return;
  }

  if (ehPedidoDeIngresso(textoBusca, metadata)) {
    resumo.ingressosKg += kgAlimentos;
    return;
  }

  if (ehPedidoDeKitAlimentacao(textoBusca)) {
    resumo.kitsKg += kgAlimentos;
    return;
  }

  if (ehPedidoDeClube(textoBusca)) {
    resumo.membrosKg += kgAlimentos;
    return;
  }

  resumo.outrosKg += kgAlimentos;
}

async function buscarPedidosPagos() {
  const { data, error } = await supabaseAdmin
    .from("pedidos")
    .select("*")
    .in("status", STATUS_PAGOS)
    .order("created_at", { ascending: false })
    .range(0, 9999);

  if (error) {
    throw new Error(`Erro ao buscar pedidos pagos: ${error.message}`);
  }

  return (data || []) as PedidoBanco[];
}

export async function GET() {
  try {
    const pedidos = await buscarPedidosPagos();

    const resumoIngressos: ResumoIngressos = {
      vendidos: 0,
      comuns: 0,
      fixos: 0,
      eventos: 0,
      eternizados: 0,
      arquivos: 0,
      projetoRevela: 0,
      outros: 0,
    };

    const resumoAlimentos: ResumoAlimentos = {
      ingressosKg: 0,
      kitsKg: 0,
      membrosKg: 0,
      outrosKg: 0,
    };

    for (const pedido of pedidos) {
      if (!statusEstaPago(pedido)) {
        continue;
      }

      somarResumoIngressos(pedido, resumoIngressos);
      somarResumoAlimentos(pedido, resumoAlimentos);
    }

    const alimentosKg =
      resumoAlimentos.ingressosKg +
      resumoAlimentos.kitsKg +
      resumoAlimentos.membrosKg +
      resumoAlimentos.outrosKg;

    const ingressosRestantes = Math.max(
      META_INGRESSOS - resumoIngressos.vendidos,
      0,
    );

    const alimentosRestantesKg = Math.max(META_ALIMENTOS_KG - alimentosKg, 0);

    return NextResponse.json({
      meta: {
        ingressos: META_INGRESSOS,
        alimentos_kg: META_ALIMENTOS_KG,
        alimentos_toneladas: META_ALIMENTOS_KG / 1000,
      },

      ingressos: {
        vendidos: resumoIngressos.vendidos,

        comuns: resumoIngressos.comuns,
        fixos: resumoIngressos.fixos,
        eventos: resumoIngressos.eventos,
        eternizados: resumoIngressos.eternizados,

        projeto_revela: resumoIngressos.projetoRevela,
        projetoRevela: resumoIngressos.projetoRevela,

        arquivo: resumoIngressos.arquivos,
        arquivos: resumoIngressos.arquivos,

        outros: resumoIngressos.outros,

        restantes: ingressosRestantes,
        percentual: calcularPercentual(
          resumoIngressos.vendidos,
          META_INGRESSOS,
        ),
      },

      alimentos: {
        kg: alimentosKg,
        toneladas: alimentosKg / 1000,
        restantes_kg: alimentosRestantesKg,
        restantes_toneladas: alimentosRestantesKg / 1000,
        percentual: calcularPercentual(alimentosKg, META_ALIMENTOS_KG),
      },

      fontes: {
        ingressos_kg: resumoAlimentos.ingressosKg,
        kits_kg: resumoAlimentos.kitsKg,
        membros_kg: resumoAlimentos.membrosKg,
        outros_kg: resumoAlimentos.outrosKg,
        projeto_revela_kg: 0,
      },

      regra: {
        ingressos_fixos:
          "Ingressos fixos/colecionáveis contam como 1 ingresso vendido.",
        ingressos_eventos:
          "Ingressos de eventos contam como 1 ingresso vendido.",
        ingressos_arquivo:
          "Ingressos Arquivo contam como 1 ingresso vendido.",
        ingressos_arquivos:
          "Ingressos Arquivo contam como 1 ingresso vendido.",
        ingressos_projeto_revela:
          "Ingressos do Projeto Revela contam no termômetro de ingressos, aparecem como Outros ingressos e não somam kg no termômetro de alimentos.",
        cotas_projeto_revela:
          "Cotas do Projeto Revela não contam como ingressos nem como kg de alimentos neste termômetro.",
        ingressos_eternizados:
          "Ingressos Eternizados contam como 1 ingresso vendido e 3 kg de alimentos, exceto quando forem do Projeto Revela.",
        ingressos_comuns:
          "Ingressos comuns, fixos, eventos e arquivos contam como 1 kg de alimento quando houver impacto alimentar informado, exceto Projeto Revela.",
        clube_apoiador:
          "Planos mensais de 1 kg contam 1 kg por pagamento aprovado.",
        clube_guardiao:
          "Plano Guardião conta 3 kg por pagamento aprovado.",
        clube_eternizado:
          "Plano anual Eternizados conta 14 kg por pagamento aprovado.",
        meta_total: "Meta total de alimentos: 106 toneladas.",
      },

      atualizado_em: new Date().toISOString(),
    });
  } catch (error) {
    console.error("ERRO AO CARREGAR META DE IMPACTO:", error);

    return NextResponse.json(
      {
        error: "Erro ao carregar meta de impacto.",
        detalhe: transformarErroEmTexto(error),
      },
      { status: 500 },
    );
  }
}
