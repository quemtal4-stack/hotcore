import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import SetasNavegacao from "@/components/SetasNavegacao";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ranking do Bem | Hot Dogueres",
  description:
    "Conheça o Ranking do Bem: reconhecimento de pessoas físicas, empresas, parceiros, patrocinadores e voluntários que fortalecem causas sociais, culturais, ambientais e de proteção animal.",
};

type CategoriaRanking = "pessoa-fisica" | "empresa" | "voluntario";
type SegmentoEmpresaRanking = "alimentacao" | "racao" | "geral";

type RegraPontuacao = {
  titulo: string;
  pontos: number | string;
  descricao: string;
};

type ParticipanteRanking = {
  id: string;
  nome: string;
  categoria: CategoriaRanking;
  tipo: "Pessoa física" | "Empresa" | "Voluntário";
  pontos: number;
  segmentoEmpresa?: SegmentoEmpresaRanking;
  cidade?: string;
  destaque?: string;
  ultimaPontuacao?: string;
};

type CompraIngressoRankingDb = {
  quantidade: number | null;
  valor_unitario: unknown;
  modelo_id: string | null;
  modelo_numero: number | null;
};

type PedidoCamisaRankingDb = {
  quantidade: number;
};

type PedidoKitRankingDb = {
  quantidade: number;
  valor_unitario: unknown;
};

type PedidoLivroRankingDb = {
  quantidade: number;
  livros: {
    numero_edicao: number;
    inclui_box: boolean | null;
  } | null;
};


type MembroClubeRankingDb = {
  id: string;
};

type VoluntarioRankingDb = {
  id: string;
};

type UsuarioRankingDb = {
  id: string;
  nome: string;
  tipo: string | null;
  cpf: string | null;
  email: string;
  telefone: string | null;
  compras_ingressos: CompraIngressoRankingDb[];
  pedidos_camisa: PedidoCamisaRankingDb[];
  pedidos_kit_alimentacao: PedidoKitRankingDb[];
  pedidos_livro: PedidoLivroRankingDb[];
  membros_clube: MembroClubeRankingDb[];
  voluntarios: VoluntarioRankingDb[];
};

const STATUS_APROVADOS = [
  "aprovado",
  "approved",
  "paid",
  "pago",
  "confirmado",
  "concluido",
  "concluído",
];

const STATUS_MEMBRO_ATIVO = ["ativo", "active"];

const PONTOS_INGRESSO_COLECIONAVEL = 20;
const PONTOS_INGRESSO_ETERNIZADO = 50;
const PONTOS_INGRESSO_PROJETO_REVELA = 80;
const PONTOS_VOLUNTARIADO_FIXO = 100;

const COTAS_PROJETO_REVELA: RegraPontuacao[] = [
  {
    titulo: "Cota 01 — Semente de Talento",
    pontos: 100,
    descricao:
      "Apoio de R$ 100,00 ao Projeto Revela. Pontuação para pessoa física ou empresa após confirmação do pagamento e validação.",
  },
  {
    titulo: "Cota 02 — Incentivador",
    pontos: 220,
    descricao:
      "Apoio de R$ 200,00 ao Projeto Revela. Pontuação para pessoa física ou empresa após confirmação do pagamento e validação.",
  },
  {
    titulo: "Cota 03 — Desenvolvedor",
    pontos: 380,
    descricao:
      "Apoio de R$ 325,00 ao Projeto Revela. Pontuação para pessoa física ou empresa após confirmação do pagamento e validação.",
  },
  {
    titulo: "Cota 04 — Adotante Integral",
    pontos: 800,
    descricao:
      "Apoio de R$ 650,00 ao Projeto Revela. Pontuação para pessoa física ou empresa após confirmação do pagamento e validação.",
  },
];

const REGRAS_PESSOA_FISICA: RegraPontuacao[] = [
  {
    titulo: "Ingresso colecionável",
    pontos: PONTOS_INGRESSO_COLECIONAVEL,
    descricao:
      "Cada ingresso comum/colecionável (R$ 20–25) comprado e aprovado gera 20 pontos no Ranking do Bem.",
  },
  {
    titulo: "Ingresso eternizado",
    pontos: PONTOS_INGRESSO_ETERNIZADO,
    descricao:
      "Cada ingresso eternizado (R$ 80–85) comprado e aprovado gera 50 pontos no Ranking do Bem.",
  },
  {
    titulo: "Ingresso Projeto Revela",
    pontos: PONTOS_INGRESSO_PROJETO_REVELA,
    descricao:
      "Cada ingresso do Projeto Hot Dogueres Revela (R$ 100) comprado e aprovado gera 80 pontos.",
  },
  ...COTAS_PROJETO_REVELA,
  {
    titulo: "Presença confirmada no evento",
    pontos: 50,
    descricao:
      "Participante presente em evento oficial da Hot Dogueres, com confirmação da equipe.",
  },
  {
    titulo: "Clube de membros ativo",
    pontos: 50,
    descricao:
      "Pontuação para membros ativos do Clube Hot Dogueres com participação regular.",
  },
  {
    titulo: "Compra de camisa oficial",
    pontos: 25,
    descricao: "Cada camisa oficial comprada e aprovada gera pontos.",
  },
  {
    titulo: "Kit solidário 01",
    pontos: 10,
    descricao: "Compra de kit de entrada de alimento ou ração.",
  },
  {
    titulo: "Kit solidário 02",
    pontos: 20,
    descricao: "Compra de kit intermediário de alimento ou ração.",
  },
  {
    titulo: "Kit solidário 03",
    pontos: 30,
    descricao: "Compra de kit avançado de alimento ou ração.",
  },
  {
    titulo: "Kit solidário 04",
    pontos: 50,
    descricao: "Compra do maior kit de alimento ou ração.",
  },
  {
    titulo: "Livro 1 / Box especial",
    pontos: 100,
    descricao: "Compra do primeiro livro ou kit box especial da coleção.",
  },
  {
    titulo: "Demais livros",
    pontos: 80,
    descricao: "Compra dos demais livros da coleção Hot Dogueres.",
  },
  {
    titulo: "Doação validada pela equipe",
    pontos: "20 a 300",
    descricao:
      "Doações extras de alimentos, ração, materiais ou apoio logístico podem pontuar após validação manual.",
  },
  {
    titulo: "Participação em campanha especial",
    pontos: "50 a 200",
    descricao:
      "Participação em campanhas oficiais da Hot Dogueres pode gerar pontos conforme regulamento divulgado.",
  },
];

const REGRAS_EMPRESAS: RegraPontuacao[] = [
  ...COTAS_PROJETO_REVELA,
  {
    titulo: "Patrocínio confirmado",
    pontos: 150,
    descricao:
      "Pontuação inicial para empresas que confirmam patrocínio, cota de evento ou apoio institucional no prazo.",
  },
  {
    titulo: "Presença no evento",
    pontos: 100,
    descricao:
      "Empresa com representante presente em evento, ação social ou projeto oficial.",
  },
  {
    titulo: "Ativação da marca",
    pontos: 150,
    descricao:
      "Montagem de stand, ação promocional, experiência de marca ou participação ativa no evento.",
  },
  {
    titulo: "Doação de produto",
    pontos: "100 a 300",
    descricao:
      "Doação de produtos, brindes, alimentos, água, ração ou materiais para ações do ecossistema.",
  },
  {
    titulo: "Ação social, animal ou ambiental",
    pontos: 150,
    descricao:
      "Participação em ações com crianças, comunidades, animais, reciclagem ou meio ambiente.",
  },
  {
    titulo: "Parceiro anual ativo",
    pontos: 100,
    descricao:
      "Pontuação mensal para empresas parceiras anuais com compromisso ativo e pagamento em dia.",
  },
  {
    titulo: "Divulgação oficial",
    pontos: 40,
    descricao:
      "Publicação autorizada da parceria nas redes sociais ou canais oficiais da empresa.",
  },
  {
    titulo: "Permuta aprovada",
    pontos: "100 a 1.000+",
    descricao:
      "Pontuação para permutas validadas manualmente conforme tamanho, recorrência e importância da entrega.",
  },
  {
    titulo: "Apoio estrutural ao evento",
    pontos: "200 a 1.000+",
    descricao:
      "Empresas que ajudarem com estrutura, transporte, som, palco, segurança, mídia ou operação podem receber pontuação extra validada.",
  },
];

const REGRAS_VOLUNTARIOS: RegraPontuacao[] = [
  {
    titulo: "Voluntariado confirmado",
    pontos: PONTOS_VOLUNTARIADO_FIXO,
    descricao:
      "Cada ação de voluntariado confirmada pela equipe Hot Dogueres gera 100 pontos no Ranking de Voluntários.",
  },
];

const ITENS_CALCULO = [
  "Compras aprovadas de ingressos",
  "Compras aprovadas de camisas oficiais",
  "Compras aprovadas de kits solidários",
  "Compras aprovadas de livros da coleção",
  "Membro ativo do Clube Hot Dogueres",
  "Cotas do Projeto Revela após confirmação e validação",
  "Presença confirmada em evento",
  "Doações, patrocínios, permutas e apoios institucionais",
];

const ITENS_CALCULO_VOLUNTARIADO = [
  "Participação confirmada como voluntário em evento ou ação social",
  "Registro validado pela equipe Hot Dogueres",
  "Pontuação exclusiva para o Ranking de Voluntários",
];

const RECONHECIMENTOS_2027 = [
  {
    titulo: "Pessoa física",
    destaque: "Certificado, medalha e quadro pintado",
    texto:
      "No evento de 04 de dezembro de 2027, a pessoa física em destaque no Ranking do Bem poderá receber uma homenagem pública no palco, certificado de reconhecimento solidário, medalha e um quadro pintado como símbolo da contribuição realizada.",
  },
  {
    titulo: "Pessoa jurídica",
    destaque: "Troféu Eraldo de Boas Ações e certificado",
    texto:
      "A empresa em destaque no ranking geral poderá receber uma homenagem no palco, certificado e o Troféu Eraldo de Boas Ações, em reconhecimento à sua participação e apoio às ações do Ecossistema Hot Dogueres.",
  },
  {
    titulo: "Cota alimentação",
    destaque: "Medalha e certificado",
    texto:
      "A empresa líder da cota de alimentação recebe medalha, certificado e o benefício comercial de alimentação definido em regulamento.",
  },
  {
    titulo: "Cota ração",
    destaque: "Medalha, certificado e bonificação",
    texto:
      "A empresa líder da cota de ração recebe medalha, certificado e a bonificação específica da causa animal, conforme regulamento próprio.",
  },
  {
    titulo: "Voluntários",
    destaque: "Medalha e certificado",
    texto:
      "Os voluntários em destaque recebem medalha e certificado de reconhecimento pela dedicação direta às ações sociais, culturais, ambientais e de proteção animal.",
  },
];

const REGULAMENTO_RECONHECIMENTO = [
  "O Ranking do Bem não é sorteio, rifa, concurso aleatório ou promessa de ganho financeiro.",
  "A participação deve ter como objetivo principal apoiar ações sociais, culturais, educativas, ambientais e de proteção animal.",
  "Os pontos servem para reconhecer publicamente boas ações já realizadas e aprovadas.",
  "Compras e assinaturas só pontuam após confirmação de pagamento aprovado.",
  "Ações presenciais, voluntariado, doações, patrocínios, permutas e apoios extras podem depender de validação manual da equipe.",
  "Para receber reconhecimento presencial no evento, poderá ser exigida presença do participante ou representante oficial.",
  "A data prevista para a homenagem no palco é 04 de dezembro de 2027, podendo ser ajustada conforme organização do evento.",
  "Pessoa física, pessoa jurídica, voluntários e categorias comerciais terão reconhecimentos separados.",
  "A empresa em destaque poderá receber o Troféu Eraldo de Boas Ações em homenagem pública no palco.",
  "Os critérios finais, posições reconhecidas e detalhes das homenagens poderão ser divulgados previamente em regulamento próprio.",
];

function paraNumero(valor: unknown) {
  if (typeof valor === "number") {
    return Number.isFinite(valor) ? valor : 0;
  }

  if (typeof valor === "string") {
    const numero = Number(valor);
    return Number.isFinite(numero) ? numero : 0;
  }

  if (
    valor &&
    typeof valor === "object" &&
    "toNumber" in valor &&
    typeof (valor as { toNumber: () => number }).toNumber === "function"
  ) {
    return (valor as { toNumber: () => number }).toNumber();
  }

  const numero = Number(valor);

  return Number.isFinite(numero) ? numero : 0;
}

function normalizarTexto(valor: string | null | undefined) {
  return String(valor || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function obterCategoriaUsuario(tipoUsuario: string | null): CategoriaRanking {
  const tipo = normalizarTexto(tipoUsuario);

  if (
    tipo.includes("empresa") ||
    tipo.includes("patrocinador") ||
    tipo.includes("parceiro")
  ) {
    return "empresa";
  }

  return "pessoa-fisica";
}

function obterSegmentoEmpresa(tipoUsuario: string | null): SegmentoEmpresaRanking {
  const tipo = normalizarTexto(tipoUsuario);

  if (
    tipo.includes("racao") ||
    tipo.includes("pet") ||
    tipo.includes("animal") ||
    tipo.includes("cota racao") ||
    tipo.includes("alimentacao animal")
  ) {
    return "racao";
  }

  if (
    tipo.includes("alimentacao") ||
    tipo.includes("alimento") ||
    tipo.includes("cesta") ||
    tipo.includes("cota alimentacao") ||
    tipo.includes("restaurante") ||
    tipo.includes("mercado") ||
    tipo.includes("supermercado") ||
    tipo.includes("gastronomia")
  ) {
    return "alimentacao";
  }

  return "geral";
}

function normalizarReais(valor: number) {
  if (Number.isInteger(valor) && valor > 1000) {
    return valor / 100;
  }
  return valor;
}

function obterPontosIngresso(valorUnitario: number) {
  const valor = normalizarReais(Math.round(paraNumero(valorUnitario) * 100) / 100);

  if (valor <= 25) return PONTOS_INGRESSO_COLECIONAVEL;
  if (valor <= 85) return PONTOS_INGRESSO_ETERNIZADO;
  if (valor >= 100) return PONTOS_INGRESSO_PROJETO_REVELA;

  return PONTOS_INGRESSO_COLECIONAVEL;
}

function obterPontosKit(valorUnitario: number) {
  const valor = normalizarReais(Math.round(paraNumero(valorUnitario) * 100) / 100);

  if (valor <= 25) return 10;
  if (valor <= 80) return 20;
  if (valor <= 150) return 30;
  return 50;
}

function obterPontosCotaRevela(valorUnitario: number) {
  const valor = normalizarReais(Math.round(paraNumero(valorUnitario) * 100) / 100);

  if (valor <= 100) return 100;
  if (valor <= 200) return 220;
  if (valor <= 325) return 380;
  return 800;
}

function calcularPontuacaoUsuario(
  usuario: UsuarioRankingDb,
  pontosRevelaExterno: number = 0,
) {
  const pontosIngressos = usuario.compras_ingressos.reduce(
    (total, compra) =>
      total +
      (compra.quantidade || 0) *
        obterPontosIngresso(paraNumero(compra.valor_unitario)),
    0,
  );

  const pontosCamisas = usuario.pedidos_camisa.reduce(
    (total, pedido) => total + pedido.quantidade * 25,
    0,
  );

  const pontosKits = usuario.pedidos_kit_alimentacao.reduce(
    (total, pedido) =>
      total +
      pedido.quantidade * obterPontosKit(paraNumero(pedido.valor_unitario)),
    0,
  );

  const pontosLivros = usuario.pedidos_livro.reduce((total, pedido) => {
    const livro = pedido.livros;

    if (!livro) return total;

    const pontosPorLivro =
      livro.numero_edicao === 1 || livro.inclui_box ? 100 : 80;

    return total + pedido.quantidade * pontosPorLivro;
  }, 0);

  const pontosClube = usuario.membros_clube.length * 50;
  const pontosVoluntariado = usuario.voluntarios.length * PONTOS_VOLUNTARIADO_FIXO;

  const totalBase =
    paraNumero(pontosIngressos) +
    paraNumero(pontosCamisas) +
    paraNumero(pontosKits) +
    paraNumero(pontosLivros) +
    paraNumero(pontosRevelaExterno) +
    paraNumero(pontosClube);

  const destaques = [
    { texto: "Compra de ingresso aprovada", pontos: pontosIngressos },
    { texto: "Compra de camisa oficial", pontos: pontosCamisas },
    { texto: "Compra de kit solidário", pontos: pontosKits },
    { texto: "Compra de livro da coleção", pontos: pontosLivros },
    { texto: "Cota Projeto Revela", pontos: pontosRevelaExterno },
    { texto: "Membro ativo do clube", pontos: pontosClube },
  ];

  const maiorDestaque = destaques
    .filter((item) => item.pontos > 0)
    .sort((a, b) => b.pontos - a.pontos)[0];

  return {
    totalBase,
    pontosVoluntariado,
    destaque: maiorDestaque?.texto || "Participante cadastrado",
  };
}

function ordenarRanking(participantes: ParticipanteRanking[]) {
  return [...participantes].sort((a, b) => {
    if (b.pontos !== a.pontos) return b.pontos - a.pontos;
    return a.nome.localeCompare(b.nome, "pt-BR");
  });
}

function filtrarRankingPorCategoria(
  participantes: ParticipanteRanking[],
  categoria: CategoriaRanking,
) {
  return ordenarRanking(
    participantes.filter((participante) => participante.categoria === categoria),
  );
}

function filtrarRankingEmpresaPorSegmento(
  participantes: ParticipanteRanking[],
  segmento: SegmentoEmpresaRanking,
) {
  return ordenarRanking(
    participantes.filter(
      (participante) =>
        participante.categoria === "empresa" &&
        participante.segmentoEmpresa === segmento,
    ),
  );
}

function top3(participantes: ParticipanteRanking[]) {
  return ordenarRanking(participantes).slice(0, 3);
}

function obterClassePosicao(posicao: number) {
  if (posicao === 1) return "bg-[#FCEBB6] text-[#7A4B16] ring-[#E8BD48]";
  if (posicao === 2) return "bg-[#F1F3F5] text-[#5B6470] ring-[#D9DEE5]";
  if (posicao === 3) return "bg-[#F8E8DC] text-[#9A5131] ring-[#E9C1A7]";
  return "bg-[#FDF5E6] text-[#7A4B16] ring-[#E9DDC9]";
}

function obterMedalha(posicao: number) {
  if (posicao === 1) return "🥇";
  if (posicao === 2) return "🥈";
  if (posicao === 3) return "🥉";
  return "⭐";
}

async function carregarParticipantesBanco(): Promise<ParticipanteRanking[]> {
  try {
    const usuarios = await prisma.usuarios.findMany({
      select: {
        id: true,
        nome: true,
        tipo: true,
        cpf: true,
        email: true,
        telefone: true,
        compras_ingressos: {
          where: { status: { in: STATUS_APROVADOS } },
          select: {
            quantidade: true,
            valor_unitario: true,
            modelo_id: true,
            modelo_numero: true,
          },
        },
        pedidos_camisa: {
          where: { status: { in: STATUS_APROVADOS } },
          select: { quantidade: true },
        },
        pedidos_kit_alimentacao: {
          where: { status: { in: STATUS_APROVADOS } },
          select: {
            quantidade: true,
            valor_unitario: true,
          },
        },
        pedidos_livro: {
          where: { status: { in: STATUS_APROVADOS } },
          select: {
            quantidade: true,
            livros: {
              select: {
                numero_edicao: true,
                inclui_box: true,
              },
            },
          },
        },
        membros_clube: {
          where: { status: { in: STATUS_MEMBRO_ATIVO } },
          select: { id: true },
        },
        voluntarios: {
          where: { status: { in: STATUS_APROVADOS } },
          select: { id: true },
        },
      },
    });

    const pedidosRevela = await prisma.pedidos.findMany({
      where: {
        OR: [
          { tipo: { contains: "revela", mode: "insensitive" } },
          { categoria: { contains: "revela", mode: "insensitive" } },
          { plano: { contains: "revela", mode: "insensitive" } },
          { produto: { contains: "revela", mode: "insensitive" } },
        ],
        status: { in: STATUS_APROVADOS },
      },
      select: {
        cpf: true,
        cpf_comprador: true,
        email_comprador: true,
        whatsapp: true,
        valor_unitario: true,
        quantidade: true,
      },
    });

    const mapaRevela = new Map<string, number>();

    for (const pedido of pedidosRevela) {
      const chaves = [
        pedido.cpf || "",
        pedido.cpf_comprador || "",
        pedido.email_comprador || "",
        pedido.whatsapp || "",
      ]
        .map((c) => {
          const texto = String(c).trim().toLowerCase();
          const soNumeros = texto.replace(/\D/g, "");
          return soNumeros || texto;
        })
        .filter(Boolean);

      const pontos =
        obterPontosCotaRevela(paraNumero(pedido.valor_unitario)) *
        (Number(pedido.quantidade) || 1);

      for (const chave of chaves) {
        mapaRevela.set(chave, (mapaRevela.get(chave) || 0) + pontos);
      }
    }

    const participantesBase: ParticipanteRanking[] = [];
    const participantesVoluntarios: ParticipanteRanking[] = [];

    (usuarios as UsuarioRankingDb[]).forEach((usuario) => {
      const categoria = obterCategoriaUsuario(usuario.tipo);
      const segmentoEmpresa =
        categoria === "empresa" ? obterSegmentoEmpresa(usuario.tipo) : undefined;

      const chavesUsuario = [
        usuario.cpf || "",
        usuario.email || "",
        usuario.telefone || "",
      ]
        .map((c) => {
          const texto = String(c).trim().toLowerCase();
          const soNumeros = texto.replace(/\D/g, "");
          return soNumeros || texto;
        })
        .filter(Boolean);

      const pontosRevela = chavesUsuario.reduce(
        (total, chave) => total + (mapaRevela.get(chave) || 0),
        0,
      );

      const pontuacao = calcularPontuacaoUsuario(usuario, pontosRevela);

      if (pontuacao.totalBase > 0) {
        participantesBase.push({
          id: usuario.id,
          nome: usuario.nome,
          categoria,
          segmentoEmpresa,
          tipo:
            categoria === "empresa"
              ? ("Empresa" as const)
              : ("Pessoa física" as const),
          pontos: pontuacao.totalBase,
          destaque: pontuacao.destaque,
          ultimaPontuacao: "Pontuação calculada por ações aprovadas",
        });
      }

      if (pontuacao.pontosVoluntariado > 0) {
        participantesVoluntarios.push({
          id: `${usuario.id}-voluntario`,
          nome: usuario.nome,
          categoria: "voluntario",
          tipo: "Voluntário" as const,
          pontos: pontuacao.pontosVoluntariado,
          destaque: "Voluntariado confirmado",
          ultimaPontuacao: "Pontuação exclusiva do Ranking de Voluntários",
        });
      }
    });

    return [...participantesBase, ...participantesVoluntarios];
  } catch (erro) {
    console.error("Erro ao carregar Ranking do Bem:", erro);
    return [];
  }
}

function SectionHeader({
  label,
  title,
  description,
  centered = false,
}: {
  label: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mb-8 text-center" : "mb-8"}>
      <p className="inline-flex rounded-full bg-[#FCEBB6] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#7A4B16]">
        {label}
      </p>

      <h2 className="mt-4 font-display text-3xl font-black leading-tight text-[#2D2A26] md:text-4xl">
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-3xl text-base leading-relaxed text-[#625B52] md:text-lg ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function CardEstatistica({
  titulo,
  valor,
  detalhe,
  cor,
}: {
  titulo: string;
  valor: string | number;
  detalhe?: string;
  cor: string;
}) {
  return (
    <article className="rounded-3xl border border-[#E9DDC9] bg-white p-6 text-center shadow-[0_10px_30px_rgba(45,42,38,0.06)] transition hover:-translate-y-1 hover:shadow-lg">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#83796C]">
        {titulo}
      </p>
      <p className={`mt-3 font-display text-4xl font-black md:text-5xl ${cor}`}>
        {valor}
      </p>
      {detalhe && <p className="mt-2 text-sm text-[#83796C]">{detalhe}</p>}
    </article>
  );
}

function ListaRanking({
  titulo,
  descricao,
  participantes,
  vazioTitulo,
  vazioDescricao,
  etiqueta = "Top 3",
}: {
  titulo: string;
  descricao: string;
  participantes: ParticipanteRanking[];
  vazioTitulo: string;
  vazioDescricao: string;
  etiqueta?: string;
}) {
  return (
    <section className="rounded-[1.75rem] border border-[#E9DDC9] bg-white p-5 shadow-[0_10px_30px_rgba(45,42,38,0.06)] md:p-8">
      <SectionHeader
        label={etiqueta}
        title={titulo}
        description={descricao}
        centered
      />

      <div className="space-y-3">
        {participantes.length > 0 ? (
          participantes.map((participante, index) => {
            const posicao = index + 1;

            return (
              <article
                key={participante.id}
                className="flex flex-col gap-4 rounded-2xl border border-[#E9DDC9] bg-[#FDF9F1] p-4 transition hover:-translate-y-0.5 hover:shadow-md sm:p-5 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-display text-lg font-black ring-2 ${obterClassePosicao(posicao)}`}
                  >
                    {posicao}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-black text-[#2D2A26] md:text-xl">
                        {participante.nome}
                      </h3>
                      <span aria-label={`Posição ${posicao}`}>
                        {obterMedalha(posicao)}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-[#83796C]">
                      {participante.tipo}
                      {participante.cidade ? ` • ${participante.cidade}` : ""}
                    </p>

                    {participante.destaque && (
                      <p className="mt-2 inline-flex rounded-full bg-[#FCEBB6] px-3 py-1 text-xs font-bold text-[#7A4B16]">
                        {participante.destaque}
                      </p>
                    )}

                    {participante.ultimaPontuacao && (
                      <p className="mt-2 text-xs text-[#83796C]">
                        {participante.ultimaPontuacao}
                      </p>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E9DDC9] bg-white px-5 py-3 text-center">
                  <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#83796C]">
                    Reconhecimento
                  </p>
                  <p className="font-display text-xl font-black text-[#47764C]">
                    Top {posicao}
                  </p>
                </div>
              </article>
            );
          })
        ) : (
          <div className="rounded-2xl border border-[#E9DDC9] bg-[#FDF9F1] p-8 text-center">
            <div className="text-4xl" aria-hidden="true">
              🏆
            </div>
            <h3 className="mt-4 font-display text-xl font-black text-[#2D2A26]">
              {vazioTitulo}
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#625B52]">
              {vazioDescricao}
            </p>
          </div>
        )}
      </div>

      <p className="mt-5 text-center text-xs font-bold leading-relaxed text-[#83796C]">
        A pontuação completa e o histórico de ações ficam para controle interno
        no painel administrativo.
      </p>
    </section>
  );
}

function CardRegraPontuacao({
  regra,
  variante,
}: {
  regra: RegraPontuacao;
  variante: "pessoa" | "empresa" | "voluntario";
}) {
  const classes =
    variante === "pessoa"
      ? {
          fundo: "bg-[#FFF8F5] border-[#F0D8D0]",
          pontos: "bg-[#D94A3C] text-white",
        }
      : variante === "empresa"
        ? {
            fundo: "bg-[#F2F8F8] border-[#D7E7E6]",
            pontos: "bg-[#347C8C] text-white",
          }
        : {
            fundo: "bg-[#F0F7F0] border-[#D8E6D7]",
            pontos: "bg-[#47764C] text-white",
          };

  return (
    <article
      className={`rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:shadow-sm ${classes.fundo}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-bold text-[#2D2A26]">{regra.titulo}</h3>
        <span
          className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-black ${classes.pontos}`}
        >
          +{regra.pontos} pts
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
        {regra.descricao}
      </p>
    </article>
  );
}

function HeroRanking() {
  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-8 sm:px-6 md:pb-14 md:pt-12">
      <div className="pointer-events-none absolute -left-28 -top-28 h-80 w-80 rounded-full bg-[#FCEBB6]/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 top-40 h-96 w-96 rounded-full bg-[#D94A3C]/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid overflow-hidden rounded-[2rem] border border-[#E9DDC9] bg-white shadow-[0_18px_60px_rgba(45,42,38,0.09)] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center p-6 sm:p-9 md:p-12">
            <p className="w-fit rounded-full bg-[#FCEBB6] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#7A4B16]">
              Reconhecimento solidário
            </p>

            <h1 className="mt-5 font-display text-4xl font-black leading-[1.08] text-[#2D2A26] md:text-6xl">
              Ranking do Bem
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#625B52] md:text-lg">
              Um lugar para reconhecer quem transforma solidariedade em atitude.
              Pessoas, empresas, parceiros, patrocinadores e voluntários ajudam
              a fortalecer ações sociais, culturais, educativas, ambientais e
              de proteção animal em nosso ecossistema.
            </p>

            <div className="mt-6 rounded-2xl border-l-4 border-[#D94A3C] bg-[#FFF8EC] p-5">
              <p className="text-sm font-black text-[#7A4B16]">
                A causa vem em primeiro lugar.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
                Os rankings públicos exibem apenas os três primeiros de cada
                categoria, sem mostrar pontuação, para manter a motivação de
                todos os participantes.
              </p>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Top 3 Pessoa Física",
                "Top 3 Empresas",
                "Top 3 Cota Alimentação",
                "Top 3 Cota Ração",
                "Top 3 Voluntários",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-[#E9DDC9] bg-[#FDF9F1] px-4 py-3 text-sm font-bold text-[#514A42]"
                >
                  <span className="mr-2 text-[#47764C]">✓</span>
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/cadastro?modo=ranking&origem=ranking-do-bem&tipo=ranking-do-bem&perfil=pessoa-fisica"
                className="rounded-full bg-[#D94A3C] px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#B93B31]"
              >
                Participar como pessoa física
              </Link>
              <Link
                href="/cadastro?modo=ranking&origem=ranking-do-bem&tipo=ranking-do-bem&perfil=empresa"
                className="rounded-full border border-[#347C8C] bg-white px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-[#347C8C] transition hover:-translate-y-0.5 hover:bg-[#F2F8F8]"
              >
                Participar como empresa
              </Link>
            </div>
          </div>

          <div className="relative min-h-[300px] bg-gradient-to-br from-[#FFF8EC] to-[#F8E8DC] md:min-h-[480px]">
            <Image
              src="/images/ranking-do-bem-cartoon.png"
              alt="Ilustração do Ranking do Bem Hot Dogueres"
              fill
              className="object-contain object-center p-4 md:p-8"
              sizes="(max-width: 1024px) 100vw, 560px"
              priority
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-sm backdrop-blur-sm md:bottom-6 md:left-6 md:right-6">
              <p className="text-sm font-black text-[#2D2A26]">
                Cada contribuição fortalece uma causa.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#625B52]">
                Acompanhe os reconhecimentos e descubra como fazer parte.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function RankingDoBemPage({
  searchParams,
}: {
  searchParams?: Promise<{
    cadastro?: string;
    sucesso?: string;
  }>;
}) {
  const parametros = await searchParams;

  const valorCadastro = String(
    parametros?.cadastro || parametros?.sucesso || "",
  ).toLowerCase();

  const cadastroSucesso =
    valorCadastro === "sucesso" ||
    valorCadastro === "ok" ||
    valorCadastro === "true" ||
    valorCadastro === "1";

  const participantes = await carregarParticipantesBanco();

  const rankingPessoaFisicaCompleto = filtrarRankingPorCategoria(
    participantes,
    "pessoa-fisica",
  );

  const rankingEmpresasCompleto = filtrarRankingPorCategoria(
    participantes,
    "empresa",
  );

  const rankingPessoaFisica = top3(rankingPessoaFisicaCompleto);
  const rankingEmpresas = top3(rankingEmpresasCompleto);

  const rankingAlimentacao = top3(
    filtrarRankingEmpresaPorSegmento(participantes, "alimentacao"),
  );

  const rankingRacao = top3(
    filtrarRankingEmpresaPorSegmento(participantes, "racao"),
  );

  const rankingVoluntarios = top3(
    filtrarRankingPorCategoria(participantes, "voluntario"),
  );

  const totalParticipantes = participantes.length;
  const totalPessoasFisicas = rankingPessoaFisicaCompleto.length;
  const totalEmpresas = rankingEmpresasCompleto.length;
  const totalEmpresasAlimentacao = filtrarRankingEmpresaPorSegmento(
    participantes,
    "alimentacao",
  ).length;
  const totalEmpresasRacao = filtrarRankingEmpresaPorSegmento(
    participantes,
    "racao",
  ).length;
  const totalVoluntarios = filtrarRankingPorCategoria(
    participantes,
    "voluntario",
  ).length;

  return (
    <>
      <SetasNavegacao
        anterior="/city-quest"
        proxima="/clube-de-membros"
        labelAnterior="Voltar para City Quest"
        labelProxima="Ir para Clube de Membros"
      />

      <main className="min-h-screen overflow-hidden bg-[#FDF5E6] text-[#2D2A26]">
        <HeroRanking />

        {cadastroSucesso && (
          <section className="px-4 pb-10 sm:px-6">
            <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border-4 border-[#47764C] bg-white text-left shadow-2xl">
              <div className="bg-[#47764C] px-6 py-6 text-center text-white">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-green-100">
                  Cadastro concluído
                </p>

                <h2 className="mt-2 text-3xl font-black leading-tight md:text-4xl">
                  Parabéns! Agora você faz parte do Ecossistema Hot Dogueres.
                </h2>
              </div>

              <div className="p-6 text-center md:p-8">
                <p className="mx-auto max-w-3xl text-base font-bold leading-relaxed text-[#514A42] md:text-lg">
                  Seu cadastro foi recebido com sucesso. A partir de agora,
                  suas compras aprovadas, participações, doações, cotas,
                  presença em eventos e ações validadas poderão gerar pontos no
                  Ranking do Bem.
                </p>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div className="rounded-3xl bg-[#F1F7EF] p-5 shadow-sm ring-1 ring-green-100">
                    <p className="text-3xl">✅</p>
                    <h3 className="mt-3 text-lg font-black text-[#2D2A26]">
                      Cadastro recebido
                    </h3>
                    <p className="mt-2 text-sm font-bold leading-relaxed text-[#625B52]">
                      Seus dados foram registrados para participação no
                      ecossistema.
                    </p>
                  </div>

                  <div className="rounded-3xl bg-[#FFF8EC] p-5 shadow-sm ring-1 ring-yellow-100">
                    <p className="text-3xl">🏆</p>
                    <h3 className="mt-3 text-lg font-black text-[#2D2A26]">
                      Ranking do Bem
                    </h3>
                    <p className="mt-2 text-sm font-bold leading-relaxed text-[#625B52]">
                      Os pontos aparecem após ações aprovadas ou validadas pela
                      equipe.
                    </p>
                  </div>

                  <div className="rounded-3xl bg-[#FFF8F5] p-5 shadow-sm ring-1 ring-red-100">
                    <p className="text-3xl">❤️</p>
                    <h3 className="mt-3 text-lg font-black text-[#2D2A26]">
                      Continue participando
                    </h3>
                    <p className="mt-2 text-sm font-bold leading-relaxed text-[#625B52]">
                      Cada compra, apoio ou boa ação fortalece sua presença no
                      projeto.
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    href="/ranking-do-bem"
                    className="rounded-full bg-[#47764C] px-6 py-3 text-center text-sm font-black uppercase tracking-wide text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#365D3A]"
                  >
                    Ver Ranking do Bem
                  </Link>

                  <Link
                    href="/"
                    className="rounded-full bg-[#D94A3C] px-6 py-3 text-center text-sm font-black uppercase tracking-wide text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#B93B31]"
                  >
                    Participar das campanhas
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="px-4 pb-10 sm:px-6 md:pb-14">
          <div className="mx-auto max-w-6xl">
            <div className="rounded-[1.75rem] border border-[#E9DDC9] bg-white p-6 text-center shadow-[0_10px_30px_rgba(45,42,38,0.06)] md:p-10">
              <p className="inline-flex rounded-full bg-[#F7ECD8] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#7A4B16]">
                Pessoas, empresas e voluntários lado a lado pelo bem
              </p>
              <h2 className="mt-4 font-display text-3xl font-black text-[#2D2A26] md:text-5xl">
                Solidariedade que se transforma em reconhecimento
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#625B52]">
                Participar é apoiar iniciativas reais. Compras, cotas, presença,
                voluntariado, doações e parcerias podem gerar pontos conforme
                as regras e a confirmação de cada ação.
              </p>

              <div className="mx-auto mt-6 max-w-3xl rounded-2xl bg-[#FFF8EC] p-5 text-left">
                <p className="text-sm font-black text-[#7A4B16]">
                  O ranking reconhece ações; não premia a sorte.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
                  A liderança no ranking geral não concede automaticamente
                  benefício comercial de alimentação ou ração. Benefícios por
                  categoria devem respeitar o ranking específico da cota
                  correspondente.
                </p>
              </div>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/cadastro?modo=ranking&origem=ranking-do-bem&tipo=ranking-do-bem&perfil=pessoa-fisica"
                  className="rounded-full bg-[#D94A3C] px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#B93B31]"
                >
                  Quero participar como pessoa
                </Link>
                <Link
                  href="/cadastro?modo=ranking&origem=ranking-do-bem&tipo=ranking-do-bem&perfil=empresa"
                  className="rounded-full bg-[#347C8C] px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#286574]"
                >
                  Quero participar como empresa
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-12 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-6">
            <CardEstatistica
              titulo="Participantes"
              valor={totalParticipantes}
              detalhe="Com ações aprovadas"
              cor="text-[#D94A3C]"
            />
            <CardEstatistica
              titulo="Categorias"
              valor={5}
              detalhe="Rankings públicos"
              cor="text-[#B27B13]"
            />
            <CardEstatistica
              titulo="Pessoas físicas"
              valor={totalPessoasFisicas}
              detalhe="Participantes individuais"
              cor="text-[#47764C]"
            />
            <CardEstatistica
              titulo="Empresas alimentação"
              valor={totalEmpresasAlimentacao}
              detalhe="Cota alimentação"
              cor="text-[#347C8C]"
            />
            <CardEstatistica
              titulo="Empresas ração"
              valor={totalEmpresasRacao}
              detalhe="Cota ração"
              cor="text-[#7A4B16]"
            />
            <CardEstatistica
              titulo="Voluntários"
              valor={totalVoluntarios}
              detalhe="Ações confirmadas"
              cor="text-[#47764C]"
            />
          </div>
        </section>

        <section className="px-4 pb-12 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
            <ListaRanking
              titulo="Ranking Geral — Pessoa Física"
              descricao="Top 3 participantes individuais. A pontuação não aparece publicamente para manter a motivação de todos os participantes."
              participantes={rankingPessoaFisica}
              vazioTitulo="Sua história pode começar aqui"
              vazioDescricao="Os primeiros nomes aparecerão após compras aprovadas, doações confirmadas ou participação validada em ações."
              etiqueta="Top 3 pessoa física"
            />

            <ListaRanking
              titulo="Ranking Geral — Empresas"
              descricao="Top 3 empresas gerais do ecossistema. Este ranking reconhece presença institucional, mas não concede automaticamente benefício de alimentação ou ração."
              participantes={rankingEmpresas}
              vazioTitulo="Empresas também fazem a diferença"
              vazioDescricao="As empresas parceiras aparecerão após confirmação de patrocínio, cota, apoio ou parceria."
              etiqueta="Top 3 empresas"
            />

            <ListaRanking
              titulo="Ranking Cota Alimentação"
              descricao="Top 3 exclusivo para empresas da cota de alimentação. Empresas de ração não disputam o benefício específico de alimentação."
              participantes={rankingAlimentacao}
              vazioTitulo="Nenhuma empresa de alimentação pontuada ainda"
              vazioDescricao="As empresas desta categoria aparecerão quando forem identificadas como cota de alimentação e tiverem ações aprovadas."
              etiqueta="Top 3 alimentação"
            />

            <ListaRanking
              titulo="Ranking Cota Ração"
              descricao="Top 3 exclusivo para empresas da cota de ração. O benefício desta categoria deve ser ligado à ração ou à causa animal."
              participantes={rankingRacao}
              vazioTitulo="Nenhuma empresa de ração pontuada ainda"
              vazioDescricao="As empresas desta categoria aparecerão quando forem identificadas como cota de ração e tiverem ações aprovadas."
              etiqueta="Top 3 ração"
            />

            <ListaRanking
              titulo="Ranking de Voluntários"
              descricao="Top 3 de voluntários com ações confirmadas. A pontuação de voluntariado não entra no ranking geral de pessoa física."
              participantes={rankingVoluntarios}
              vazioTitulo="Voluntários em destaque em breve"
              vazioDescricao="Os primeiros voluntários aparecerão após confirmação de participação em ações e eventos."
              etiqueta="Top 3 voluntários"
            />

            <section className="rounded-[1.75rem] border border-[#E9DDC9] bg-white p-5 shadow-[0_10px_30px_rgba(45,42,38,0.06)] md:p-8">
              <SectionHeader
                label="Como participar"
                title="Seja voluntário"
                description="Ajudar diretamente nas ações é uma forma especial de fazer parte do Ecossistema Hot Dogueres."
                centered
              />

              <div className="space-y-4 rounded-3xl bg-[#F1F7EF] p-5">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm font-black text-[#2D2A26]">
                    Ações sociais e eventos
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#625B52]">
                    Apoie na organização, entrega de alimentos, cuidado animal e
                    outras atividades.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm font-black text-[#2D2A26]">
                    Reconhecimento próprio
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#625B52]">
                    Cada ação confirmada gera pontos no Ranking de Voluntários.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm font-black text-[#2D2A26]">
                    Medalha e certificado
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#625B52]">
                    Os destaques recebem medalha e certificado de voluntariado.
                  </p>
                </div>
              </div>

              <p className="mt-5 text-center text-xs font-bold leading-relaxed text-[#83796C]">
                O cadastro de voluntários é feito pelo painel administrativo ou
                por formulário oficial da equipe Hot Dogueres.
              </p>
            </section>
          </div>
        </section>

        <section className="px-4 pb-12 sm:px-6">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] border border-[#E9DDC9] bg-white p-6 shadow-[0_10px_30px_rgba(45,42,38,0.06)] md:p-10">
            <SectionHeader
              label="04 de dezembro de 2027"
              title="Dia do Reconhecimento Solidário"
              description="A proposta é homenagear quem mais ajudou ao longo da jornada. A pessoa, empresa ou voluntário participa pela causa; o reconhecimento celebra as contribuições que fizeram a diferença para o Ecossistema Hot Dogueres."
              centered
            />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {RECONHECIMENTOS_2027.map((item, index) => (
                <article
                  key={item.titulo}
                  className={`rounded-2xl border p-5 transition hover:-translate-y-1 hover:shadow-md ${
                    index === 1
                      ? "border-[#D7E7E6] bg-[#F2F8F8]"
                      : "border-[#E9DDC9] bg-[#FDF9F1]"
                  }`}
                >
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-[#7A4B16]">
                    {item.titulo}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-black text-[#2D2A26]">
                    {item.destaque}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#625B52]">
                    {item.texto}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-12 sm:px-6">
          <div className="mx-auto rounded-[1.75rem] border border-[#E9DDC9] bg-white p-6 shadow-[0_10px_30px_rgba(45,42,38,0.06)] md:p-9 lg:max-w-6xl">
            <SectionHeader
              label="Benefícios por categoria"
              title="O ranking geral reconhece. Os rankings de cotas organizam benefícios comerciais."
              description="A empresa de alimentação disputa benefícios de alimentação dentro da sua categoria. A empresa de ração disputa benefícios de ração dentro da sua categoria. O benefício exato da cota ração ainda pode ser definido em regulamento próprio."
              centered
            />

            <div className="grid gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-[#E9DDC9] bg-[#FDF9F1] p-5">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-[#7A4B16]">
                  Ranking geral
                </p>
                <h3 className="mt-3 text-xl font-black text-[#2D2A26]">
                  Reconhecimento público
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#625B52]">
                  Serve para homenagem, visibilidade e reconhecimento. Não
                  libera automaticamente percentual de alimentação ou ração.
                </p>
              </article>

              <article className="rounded-2xl border border-[#E9DDC9] bg-[#FFF8F5] p-5">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-[#7A4B16]">
                  Cota alimentação
                </p>
                <h3 className="mt-3 text-xl font-black text-[#2D2A26]">
                  Benefício de alimentação
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#625B52]">
                  A líder desta categoria pode disputar a bonificação de
                  alimentação, como o acréscimo de 10%, conforme regulamento.
                </p>
              </article>

              <article className="rounded-2xl border border-[#D7E7E6] bg-[#F2F8F8] p-5">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-[#347C8C]">
                  Cota ração
                </p>
                <h3 className="mt-3 text-xl font-black text-[#2D2A26]">
                  Benefício da causa animal
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#625B52]">
                  A líder desta categoria deve concorrer a benefício específico
                  de ração ou causa animal. O percentual final pode ser definido
                  em regulamento.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="px-4 pb-12 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-3">
            <div className="rounded-[1.75rem] border border-[#E9DDC9] bg-white p-5 shadow-[0_10px_30px_rgba(45,42,38,0.06)] md:p-8">
              <SectionHeader
                label="Pessoa física"
                title="Como participar e pontuar"
                description="Compradores, membros, doadores e apoiadores podem contribuir de diferentes maneiras."
              />
              <div className="space-y-3">
                {REGRAS_PESSOA_FISICA.map((regra) => (
                  <CardRegraPontuacao
                    key={regra.titulo}
                    regra={regra}
                    variante="pessoa"
                  />
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-[#E9DDC9] bg-white p-5 shadow-[0_10px_30px_rgba(45,42,38,0.06)] md:p-8">
              <SectionHeader
                label="Empresas"
                title="Como empresas podem fazer parte"
                description="Patrocinadores, apoiadores e parceiros institucionais podem fortalecer iniciativas e receber reconhecimento."
              />
              <div className="space-y-3">
                {REGRAS_EMPRESAS.map((regra) => (
                  <CardRegraPontuacao
                    key={regra.titulo}
                    regra={regra}
                    variante="empresa"
                  />
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-[#D8E6D7] bg-white p-5 shadow-[0_10px_30px_rgba(45,42,38,0.06)] md:p-8">
              <SectionHeader
                label="Voluntários"
                title="Como pontuar no Ranking de Voluntários"
                description="Ações presenciais de voluntariado confirmadas pela equipe geram pontos exclusivos nesta categoria."
              />
              <div className="space-y-3">
                {REGRAS_VOLUNTARIOS.map((regra) => (
                  <CardRegraPontuacao
                    key={regra.titulo}
                    regra={regra}
                    variante="voluntario"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-12 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-[1.75rem] border border-[#D8E6D7] bg-white p-6 shadow-[0_10px_30px_rgba(45,42,38,0.06)] md:p-9">
            <SectionHeader
              label="Cálculo e validação"
              title="Como os pontos são registrados"
              description="Compras aprovadas de ingressos, camisas, kits e livros, além de membros ativos, são consideradas no cálculo automático. Cotas do Projeto Revela e ações como presença, voluntariado, doações, patrocínios, permutas e apoios institucionais dependem de confirmação e validação da equipe."
              centered
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ITENS_CALCULO.map((item, index) => (
                <div
                  key={item}
                  className={`rounded-2xl border p-4 ${
                    index < 5
                      ? "border-[#D8E6D7] bg-[#F1F7EF]"
                      : "border-[#E9DDC9] bg-[#FDF9F1]"
                  }`}
                >
                  <p className="text-sm font-bold leading-relaxed text-[#514A42]">
                    <span className="mr-2 font-black text-[#47764C]">✓</span>
                    {item}
                  </p>
                  <p className="mt-2 text-[10px] font-black uppercase tracking-wide text-[#83796C]">
                    {index < 5 ? "Cálculo automático" : "Confirmação da equipe"}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ITENS_CALCULO_VOLUNTARIADO.map((item, index) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[#D8E6D7] bg-[#F0F7F0] p-4"
                >
                  <p className="text-sm font-bold leading-relaxed text-[#514A42]">
                    <span className="mr-2 font-black text-[#47764C]">✓</span>
                    {item}
                  </p>
                  <p className="mt-2 text-[10px] font-black uppercase tracking-wide text-[#83796C]">
                    {index < 2 ? "Confirmação da equipe" : "Ranking separado"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-12 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-[1.75rem] border border-[#E9DDC9] bg-white p-6 shadow-[0_10px_30px_rgba(45,42,38,0.06)] md:p-9">
            <SectionHeader
              label="Regulamento base"
              title="Regras para o reconhecimento"
              description="O Ranking do Bem existe para reconhecer boas ações e homenagear pessoas, empresas e voluntários. Estas regras ajudam a manter a participação transparente e ligada às contribuições realizadas."
              centered
            />

            <div className="grid gap-3 md:grid-cols-2">
              {REGULAMENTO_RECONHECIMENTO.map((regra, index) => (
                <article
                  key={regra}
                  className="rounded-2xl border border-[#E9DDC9] bg-[#FDF9F1] p-4"
                >
                  <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#7A4B16]">
                    Regra {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#514A42]">
                    {regra}
                  </p>
                </article>
              ))}
            </div>

            <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-[#83796C]">
              O regulamento final poderá ser ajustado e publicado antes do
              evento, com critérios detalhados de pontuação, validação, presença
              e reconhecimento.
            </p>
          </div>
        </section>

        <section className="px-4 pb-12 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
            <article className="rounded-[1.75rem] border border-[#E9DDC9] bg-white p-6 shadow-[0_10px_30px_rgba(45,42,38,0.06)] md:p-8">
              <p className="text-xs font-black uppercase tracking-[0.15em] text-[#7A4B16]">
                Apoie o primeiro projeto da ONG
              </p>
              <h2 className="mt-3 font-display text-2xl font-black leading-tight text-[#2D2A26]">
                Ajude crianças a descobrir novos caminhos.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#625B52]">
                As cotas mensais do Projeto Hot Dogueres Revela ajudam a manter
                aulas gratuitas de judô, dança e pintura para crianças de
                escolas públicas.
              </p>
              <Link
                href="/projeto-revela#apoie"
                className="mt-5 inline-flex rounded-full bg-[#D94A3C] px-5 py-3 text-center text-xs font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-[#B93B31]"
              >
                Conhecer as cotas mensais
              </Link>
            </article>

            <article className="rounded-[1.75rem] border border-[#E9DDC9] bg-[#FFF8EC] p-6 md:p-8">
              <p className="text-xs font-black uppercase tracking-[0.15em] text-[#7A4B16]">
                Um apoio que fica na memória
              </p>
              <h2 className="mt-3 font-display text-2xl font-black leading-tight text-[#2D2A26]">
                Escolha um ingresso colecionável.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#625B52]">
                Cada ingresso comemorativo do Projeto Revela apoia a iniciativa
                e celebra uma modalidade: judô, dança ou pintura.
              </p>
              <Link
                href="/projeto-revela#ingressos"
                className="mt-5 inline-flex rounded-full bg-[#FCEBB6] px-5 py-3 text-center text-xs font-black uppercase tracking-wide text-[#514A42] transition hover:-translate-y-0.5 hover:bg-[#F2B705]"
              >
                Ver ingressos colecionáveis
              </Link>
            </article>
          </div>
        </section>

        <section className="px-4 pb-16 sm:px-6 md:pb-20">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#2D2A26] px-6 py-10 text-center text-white shadow-[0_18px_50px_rgba(45,42,38,0.16)] md:px-12 md:py-14">
            <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#FCEBB6]">
              Faça parte do movimento
            </p>
            <h2 className="mx-auto mt-5 max-w-4xl font-display text-3xl font-black leading-tight md:text-5xl">
              O bem cresce quando cada pessoa e cada empresa decide participar.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/75">
              O Ranking do Bem celebra atitudes concretas e conecta apoiadores
              às causas que precisam de oportunidade, cuidado e continuidade.
            </p>
            <p className="mx-auto mt-4 max-w-3xl text-sm font-bold leading-relaxed text-[#FCEBB6]">
              Os pontos aparecem após aprovação. Compras pelo Mercado Pago
              pontuam após pagamento aprovado; ações, doações, patrocínios,
              presença e voluntariado podem ser confirmados pela equipe.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/cadastro?modo=ranking&origem=ranking-do-bem&tipo=ranking-do-bem&perfil=pessoa-fisica"
                className="rounded-full bg-[#FCEBB6] px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-[#2D2A26] transition hover:-translate-y-0.5 hover:bg-[#F2B705]"
              >
                Participar como pessoa física
              </Link>
              <Link
                href="/cadastro?modo=ranking&origem=ranking-do-bem&tipo=ranking-do-bem&perfil=empresa"
                className="rounded-full border border-white/25 bg-white/10 px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-white/20"
              >
                Participar como empresa
              </Link>
              <Link
                href="/"
                className="rounded-full border border-white/25 px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                Voltar ao início
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
