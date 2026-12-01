import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import SetasNavegacao from "@/components/SetasNavegacao";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ranking do Bem | Hot Dogueres",
  description:
    "Reconhecimento solidário do Ecossistema Hot Dogueres. Ranking de pessoas físicas, empresas, parceiros e patrocinadores que ajudam causas sociais, culturais, ambientais e de proteção animal.",
};

type CategoriaRanking = "pessoa-fisica" | "empresa";

type RegraPontuacao = {
  titulo: string;
  pontos: number | string;
  descricao: string;
};

type ParticipanteRanking = {
  id: string;
  nome: string;
  categoria: CategoriaRanking;
  tipo: "Pessoa física" | "Empresa";
  pontos: number;
  cidade?: string;
  destaque?: string;
  ultimaPontuacao?: string;
};

type CompraIngressoRankingDb = {
  quantidade: number | null;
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

type UsuarioRankingDb = {
  id: string;
  nome: string;
  tipo: string | null;
  compras_ingressos: CompraIngressoRankingDb[];
  pedidos_camisa: PedidoCamisaRankingDb[];
  pedidos_kit_alimentacao: PedidoKitRankingDb[];
  pedidos_livro: PedidoLivroRankingDb[];
  membros_clube: MembroClubeRankingDb[];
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

const PONTOS_INGRESSO_APROVADO = 100;

const COTAS_PROJETO_REVELA: RegraPontuacao[] = [
  {
    titulo: "Cota 01 — Semente de Talento",
    pontos: 100,
    descricao:
      "Apoio de R$ 100,00 ao Projeto Revela. Pontuação válida para pessoa física e pessoa jurídica após confirmação do pagamento.",
  },
  {
    titulo: "Cota 02 — Incentivador",
    pontos: 220,
    descricao:
      "Apoio de R$ 200,00 ao Projeto Revela. Pontuação válida para pessoa física e pessoa jurídica após confirmação do pagamento.",
  },
  {
    titulo: "Cota 03 — Desenvolvedor",
    pontos: 380,
    descricao:
      "Apoio de R$ 325,00 ao Projeto Revela. Pontuação válida para pessoa física e pessoa jurídica após confirmação do pagamento.",
  },
  {
    titulo: "Cota 04 — Adotante Integral",
    pontos: 800,
    descricao:
      "Apoio de R$ 650,00 ao Projeto Revela. Pontuação válida para pessoa física e pessoa jurídica após confirmação do pagamento.",
  },
];

const REGRAS_PESSOA_FISICA: RegraPontuacao[] = [
  {
    titulo: "Compra de ingresso",
    pontos: PONTOS_INGRESSO_APROVADO,
    descricao:
      "Cada ingresso de R$ 100,00 comprado e aprovado gera 100 pontos no Ranking do Bem.",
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
    titulo: "Ingresso colecionável ou eternizado",
    pontos: 30,
    descricao:
      "Compra de ingresso colecionável, histórico ou eternizado aprovado no sistema.",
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
    titulo: "Voluntário em evento",
    pontos: 100,
    descricao:
      "Participação confirmada como voluntário em evento, ação social ou ação de apoio.",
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

const ITENS_CALCULO = [
  "Compra aprovada no Mercado Pago",
  "Compra de ingresso de R$ 100,00",
  "Cotas do Projeto Revela",
  "Compra de ingresso colecionável",
  "Compra de camisa oficial",
  "Compra de kit solidário",
  "Compra dos livros da coleção",
  "Clube de membros ativo",
  "Presença confirmada em evento",
  "Participação como voluntário",
  "Validação manual da equipe",
];

const RECONHECIMENTOS_2027 = [
  {
    titulo: "Pessoa física",
    destaque: "Certificado, medalha e homenagem no palco",
    texto:
      "No evento de 04 de dezembro de 2027, a pessoa física em destaque no Ranking do Bem poderá receber uma homenagem pública no palco, certificado de reconhecimento solidário e medalha pela contribuição realizada.",
  },
  {
    titulo: "Pessoa jurídica",
    destaque: "Troféu Eraldo de Boas Ações",
    texto:
      "A empresa em destaque poderá receber uma homenagem no palco e o Troféu Eraldo de Boas Ações, em reconhecimento à sua participação e apoio às ações do Ecossistema Hot Dogueres. O restante da homenagem será surpresa.",
  },
  {
    titulo: "Critério principal",
    destaque: "Reconhecimento pela causa",
    texto:
      "Não é sorteio e não é promessa de prêmio. O reconhecimento considera pontos acumulados, ações aprovadas, presença confirmada quando exigida e validação da equipe Hot Dogueres.",
  },
];

const REGULAMENTO_RECONHECIMENTO = [
  "O Ranking do Bem não é sorteio, rifa, concurso aleatório ou promessa de ganho financeiro.",
  "A participação deve ter como objetivo principal apoiar ações sociais, culturais, educativas, ambientais e de proteção animal.",
  "Os pontos servem para reconhecer publicamente boas ações já realizadas e aprovadas.",
  "Compras e assinaturas só pontuam após confirmação de pagamento aprovado.",
  "Ações presenciais, voluntariado, doações, permutas e apoios extras podem depender de validação manual da equipe.",
  "Para receber reconhecimento presencial no evento, poderá ser exigida presença do participante ou representante oficial.",
  "A data prevista para a homenagem no palco é 04 de dezembro de 2027, podendo ser ajustada conforme organização do evento.",
  "Pessoa física e pessoa jurídica terão reconhecimentos separados, respeitando suas categorias dentro do Ranking do Bem.",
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

function obterCategoriaUsuario(tipoUsuario: string | null): CategoriaRanking {
  const tipo = String(tipoUsuario || "").toLowerCase();

  if (
    tipo.includes("empresa") ||
    tipo.includes("patrocinador") ||
    tipo.includes("parceiro")
  ) {
    return "empresa";
  }

  return "pessoa-fisica";
}

function obterPontosKit(valorUnitario: number) {
  if (valorUnitario <= 25) {
    return 10;
  }

  if (valorUnitario <= 80) {
    return 20;
  }

  if (valorUnitario <= 150) {
    return 30;
  }

  return 50;
}

function calcularPontuacaoUsuario(usuario: UsuarioRankingDb) {
  const pontosIngressos = usuario.compras_ingressos.reduce((total, compra) => {
    return total + (compra.quantidade || 0) * PONTOS_INGRESSO_APROVADO;
  }, 0);

  const pontosIngressosEternizados = usuario.compras_ingressos.reduce(
    (total, compra) => {
      const temModeloColecionavel =
        Boolean(compra.modelo_id) || Boolean(compra.modelo_numero);

      if (!temModeloColecionavel) {
        return total;
      }

      return total + (compra.quantidade || 0) * 30;
    },
    0
  );

  const pontosCamisas = usuario.pedidos_camisa.reduce((total, pedido) => {
    return total + pedido.quantidade * 25;
  }, 0);

  const pontosKits = usuario.pedidos_kit_alimentacao.reduce((total, pedido) => {
    const valorUnitario = paraNumero(pedido.valor_unitario);
    const pontosPorKit = obterPontosKit(valorUnitario);

    return total + pedido.quantidade * pontosPorKit;
  }, 0);

  const pontosLivros = usuario.pedidos_livro.reduce((total, pedido) => {
    const livro = pedido.livros;

    if (!livro) {
      return total;
    }

    const pontosPorLivro =
      livro.numero_edicao === 1 || livro.inclui_box ? 100 : 80;

    return total + pedido.quantidade * pontosPorLivro;
  }, 0);

  const pontosClube = usuario.membros_clube.length * 50;

  const total =
    pontosIngressos +
    pontosIngressosEternizados +
    pontosCamisas +
    pontosKits +
    pontosLivros +
    pontosClube;

  const destaques = [
    { texto: "Compra de ingresso aprovada", pontos: pontosIngressos },
    {
      texto: "Ingresso colecionável / eternizado",
      pontos: pontosIngressosEternizados,
    },
    { texto: "Compra de camisa oficial", pontos: pontosCamisas },
    { texto: "Compra de kit solidário", pontos: pontosKits },
    { texto: "Compra de livro da coleção", pontos: pontosLivros },
    { texto: "Membro ativo do clube", pontos: pontosClube },
  ];

  const maiorDestaque = destaques
    .filter((item) => item.pontos > 0)
    .sort((a, b) => b.pontos - a.pontos)[0];

  return {
    total,
    destaque: maiorDestaque?.texto || "Participante cadastrado",
  };
}

function ordenarRanking(participantes: ParticipanteRanking[]) {
  return [...participantes].sort((a, b) => b.pontos - a.pontos);
}

function filtrarRankingPorCategoria(
  participantes: ParticipanteRanking[],
  categoria: CategoriaRanking
) {
  return ordenarRanking(
    participantes.filter((participante) => participante.categoria === categoria)
  );
}

function somarPontos(participantes: ParticipanteRanking[]) {
  return participantes.reduce(
    (total, participante) => total + participante.pontos,
    0
  );
}

function obterClassePosicao(posicao: number) {
  if (posicao === 1) {
    return "bg-hotcore-yellow text-hotcore-dark ring-hotcore-yellowDark";
  }

  if (posicao === 2) {
    return "bg-hotcore-gray text-white ring-hotcore-border";
  }

  if (posicao === 3) {
    return "bg-orange-500 text-white ring-orange-200";
  }

  return "bg-hotcore-red text-white ring-hotcore-red/30";
}

function obterMedalha(posicao: number) {
  if (posicao === 1) {
    return "🥇";
  }

  if (posicao === 2) {
    return "🥈";
  }

  if (posicao === 3) {
    return "🥉";
  }

  return "⭐";
}

async function carregarParticipantesBanco(): Promise<ParticipanteRanking[]> {
  try {
    const usuarios = await prisma.usuarios.findMany({
      select: {
        id: true,
        nome: true,
        tipo: true,
        compras_ingressos: {
          where: {
            status: {
              in: STATUS_APROVADOS,
            },
          },
          select: {
            quantidade: true,
            modelo_id: true,
            modelo_numero: true,
          },
        },
        pedidos_camisa: {
          where: {
            status: {
              in: STATUS_APROVADOS,
            },
          },
          select: {
            quantidade: true,
          },
        },
        pedidos_kit_alimentacao: {
          where: {
            status: {
              in: STATUS_APROVADOS,
            },
          },
          select: {
            quantidade: true,
            valor_unitario: true,
          },
        },
        pedidos_livro: {
          where: {
            status: {
              in: STATUS_APROVADOS,
            },
          },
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
          where: {
            status: {
              in: STATUS_MEMBRO_ATIVO,
            },
          },
          select: {
            id: true,
          },
        },
      },
    });

    return (usuarios as UsuarioRankingDb[])
      .map((usuario) => {
        const categoria = obterCategoriaUsuario(usuario.tipo);
        const pontuacao = calcularPontuacaoUsuario(usuario);

        const tipo: ParticipanteRanking["tipo"] =
          categoria === "empresa" ? "Empresa" : "Pessoa física";

        return {
          id: usuario.id,
          nome: usuario.nome,
          categoria,
          tipo,
          pontos: pontuacao.total,
          destaque: pontuacao.destaque,
          ultimaPontuacao: "Pontuação calculada por ações aprovadas",
        };
      })
      .filter((participante) => participante.pontos > 0);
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
      <span className="mb-3 inline-block text-sm font-black uppercase tracking-[0.2em] text-hotcore-red">
        {label}
      </span>

      <h2 className="font-display text-3xl font-black leading-tight text-hotcore-dark md:text-4xl">
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-3xl text-base font-bold leading-relaxed text-hotcore-gray ${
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
    <article className="rounded-3xl bg-white p-6 text-center shadow-soft ring-1 ring-hotcore-border transition hover:-translate-y-1 hover:shadow-hotcore">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-hotcore-gray">
        {titulo}
      </p>

      <p className={`mt-3 font-display text-4xl font-black md:text-5xl ${cor}`}>
        {valor}
      </p>

      {detalhe && (
        <p className="mt-2 text-sm font-bold text-hotcore-gray">{detalhe}</p>
      )}
    </article>
  );
}

function ListaRanking({
  titulo,
  descricao,
  participantes,
  vazioTitulo,
  vazioDescricao,
}: {
  titulo: string;
  descricao: string;
  participantes: ParticipanteRanking[];
  vazioTitulo: string;
  vazioDescricao: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-hotcore-border md:p-8">
      <SectionHeader label="Classificação" title={titulo} description={descricao} centered />

      <div className="mt-8 space-y-4">
        {participantes.length > 0 ? (
          participantes.map((participante, index) => {
            const posicao = index + 1;

            return (
              <article
                key={participante.id}
                className="group flex flex-col gap-4 rounded-2xl bg-hotcore-light p-5 shadow-sm ring-1 ring-hotcore-border transition hover:-translate-y-1 hover:shadow-soft md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full font-display text-xl font-black shadow-sm ring-4 ${obterClassePosicao(
                      posicao
                    )}`}
                  >
                    {posicao}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-black text-hotcore-dark">
                        {participante.nome}
                      </h3>

                      <span className="text-xl">{obterMedalha(posicao)}</span>
                    </div>

                    <p className="mt-1 text-sm font-bold text-hotcore-gray">
                      {participante.tipo}
                      {participante.cidade ? ` • ${participante.cidade}` : ""}
                    </p>

                    {participante.destaque && (
                      <p className="mt-2 inline-flex rounded-full bg-hotcore-red/10 px-3 py-1 text-xs font-black text-hotcore-red">
                        {participante.destaque}
                      </p>
                    )}

                    {participante.ultimaPontuacao && (
                      <p className="mt-2 text-xs font-bold text-hotcore-gray">
                        {participante.ultimaPontuacao}
                      </p>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl bg-white px-6 py-4 text-center shadow-sm ring-1 ring-hotcore-border">
                  <p className="text-xs font-black uppercase tracking-wide text-hotcore-gray">
                    Pontos de reconhecimento
                  </p>

                  <p className="font-display text-3xl font-black text-hotcore-success">
                    {participante.pontos.toLocaleString("pt-BR")}
                  </p>
                </div>
              </article>
            );
          })
        ) : (
          <div className="rounded-2xl bg-hotcore-light p-8 text-center ring-1 ring-hotcore-border">
            <div className="text-5xl">🏆</div>

            <p className="mt-4 font-display text-2xl font-black text-hotcore-dark">
              {vazioTitulo}
            </p>

            <p className="mx-auto mt-3 max-w-2xl text-sm font-bold leading-relaxed text-hotcore-gray">
              {vazioDescricao}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function CardRegraPontuacao({
  regra,
  variante,
}: {
  regra: RegraPontuacao;
  variante: "pessoa" | "empresa";
}) {
  const classes =
    variante === "pessoa"
      ? {
          fundo: "bg-red-50 ring-hotcore-red/15",
          pontos: "bg-hotcore-red text-white",
        }
      : {
          fundo: "bg-hotcore-light ring-hotcore-border",
          pontos: "bg-hotcore-dark text-white",
        };

  return (
    <div
      className={`rounded-2xl p-4 shadow-sm ring-1 transition hover:-translate-y-1 hover:shadow-soft ${classes.fundo}`}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-black text-hotcore-dark">{regra.titulo}</h3>

        <span
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-black shadow-sm ${classes.pontos}`}
        >
          +{regra.pontos} pts
        </span>
      </div>

      <p className="mt-2 text-sm font-bold leading-relaxed text-hotcore-gray">
        {regra.descricao}
      </p>
    </div>
  );
}

function HeroRanking() {
  return (
    <section className="relative overflow-hidden px-4 py-10 md:py-16">
      <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-hotcore-yellow/40 blur-3xl" />
      <div className="absolute right-[-120px] top-[240px] h-96 w-96 rounded-full bg-hotcore-red/25 blur-3xl" />
      <div className="absolute bottom-[-160px] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-hotcore-success/20 blur-3xl" />

      <div className="container relative">
        <div className="overflow-hidden rounded-3xl bg-hotcore-dark text-white shadow-soft ring-1 ring-hotcore-border">
          <div className="grid gap-0 lg:grid-cols-[1fr_0.95fr]">
            <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
              <p className="inline-flex w-fit rounded-full bg-hotcore-yellow px-5 py-2 text-xs font-black uppercase tracking-[0.2em] text-hotcore-dark">
                Reconhecimento solidário
              </p>

              <h1 className="mt-6 font-display text-4xl font-black leading-tight md:text-6xl">
                Ranking do Bem
              </h1>

              <p className="mt-5 max-w-3xl text-base font-bold leading-relaxed text-white/80 md:text-lg">
                Cada ponto representa uma atitude de bem. Reconhecemos pessoas,
                empresas, parceiros e patrocinadores que participam de ações
                sociais, ambientais, educacionais, solidárias e de proteção
                animal dentro do Ecossistema Hot Dogueres.
              </p>

              <div className="mt-7 rounded-2xl bg-white/10 p-5 ring-1 ring-white/10">
                <p className="text-xs font-black uppercase tracking-wide text-hotcore-yellow">
                  Não é sobre ajudar para ganhar algo.
                </p>

                <p className="mt-2 text-sm font-bold leading-relaxed text-white/75">
                  É sobre reconhecer quem decidiu ajudar pela causa. O ranking
                  valoriza boas ações já realizadas, aprovadas e validadas pela
                  Hot Dogueres, sem transformar a solidariedade em sorteio ou
                  promessa de prêmio.
                </p>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  "Compras solidárias",
                  "Patrocínios",
                  "Doações",
                  "Voluntariado",
                  "Proteção animal",
                  "Meio ambiente",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-white/10 p-4 text-sm font-black text-white ring-1 ring-white/10"
                  >
                    ✓ {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden bg-hotcore-gradient md:min-h-[420px]">
              <Image
                src="/images/ranking-do-bem-cartoon.png"
                alt="Imagem representando o Ranking do Bem Hot Dogueres"
                fill
                className="object-contain object-center p-4 md:p-8"
                sizes="(max-width: 1024px) 100vw, 560px"
                priority
              />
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
  }>;
}) {
  const parametros = await searchParams;
  const cadastroSucesso = parametros?.cadastro === "sucesso";

  const participantes = await carregarParticipantesBanco();

  const rankingGeral = ordenarRanking(participantes);
  const rankingPessoaFisica = filtrarRankingPorCategoria(
    participantes,
    "pessoa-fisica"
  );
  const rankingEmpresas = filtrarRankingPorCategoria(participantes, "empresa");

  const totalParticipantes = rankingGeral.length;
  const totalPontos = somarPontos(rankingGeral);
  const totalPessoasFisicas = rankingPessoaFisica.length;
  const totalEmpresas = rankingEmpresas.length;

  return (
    <>
      <SetasNavegacao
        anterior="/projeto-revela"
        proxima="/clube-de-membros"
        labelAnterior="Voltar para Projeto Hot Dogueres Revela"
        labelProxima="Ir para Clube de Membros"
      />

      <main className="min-h-screen bg-hotcore-light text-hotcore-dark">
        <HeroRanking />

        <section className="relative overflow-hidden px-4 py-10 md:py-14">
          <div className="absolute left-[-180px] top-[-180px] h-80 w-80 rounded-full bg-hotcore-red/20 blur-3xl" />
          <div className="absolute right-[-180px] top-[120px] h-96 w-96 rounded-full bg-hotcore-yellow/30 blur-3xl" />
          <div className="absolute bottom-[-200px] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-hotcore-success/15 blur-3xl" />

          <div className="container relative">
            <div className="rounded-3xl bg-white p-6 text-center shadow-soft ring-1 ring-hotcore-border md:p-12">
              <p className="inline-flex rounded-full bg-hotcore-red px-5 py-2 text-xs font-black uppercase tracking-[0.2em] text-white shadow-md">
                Programa de reconhecimento por boas ações
              </p>

              <h2 className="mt-6 font-display text-4xl font-black leading-tight text-hotcore-dark md:text-6xl">
                Solidariedade que pontua
              </h2>

              <p className="mx-auto mt-5 max-w-3xl text-base font-bold leading-relaxed text-hotcore-gray md:text-lg">
                Cada compra aprovada, participação, voluntariado, doação ou
                parceria ajuda a fortalecer o Ecossistema Hot Dogueres e gera
                pontos para reconhecer quem transforma solidariedade em ação.
              </p>

              {cadastroSucesso && (
                <div className="mx-auto mt-6 max-w-3xl rounded-2xl bg-green-50 p-5 text-left ring-1 ring-green-200">
                  <p className="text-sm font-black uppercase tracking-wide text-hotcore-success">
                    Cadastro recebido com sucesso
                  </p>

                  <p className="mt-2 text-sm font-bold leading-relaxed text-hotcore-gray">
                    Seu cadastro foi registrado. A pontuação será exibida quando
                    existir uma ação aprovada no banco de dados ou validada pela
                    equipe.
                  </p>
                </div>
              )}

              <div className="mx-auto mt-6 max-w-3xl rounded-2xl bg-yellow-50 p-5 ring-1 ring-yellow-200">
                <p className="text-sm font-black uppercase tracking-wide text-yellow-800">
                  Reconhecimento, não sorteio
                </p>

                <p className="mt-2 text-sm font-bold leading-relaxed text-hotcore-gray">
                  O Ranking do Bem não funciona por sorte. Ele reconhece ações
                  concretas, compras aprovadas, presença, voluntariado, doações,
                  parcerias e contribuições validadas.
                </p>
              </div>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/cadastro?tipo=ranking-do-bem&perfil=pessoa-fisica"
                  className="inline-flex justify-center rounded-full bg-hotcore-red px-7 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-button transition hover:-translate-y-1 hover:bg-hotcore-redDark"
                >
                  Participar como pessoa física
                </Link>

                <Link
                  href="/cadastro?tipo=ranking-do-bem&perfil=empresa"
                  className="inline-flex justify-center rounded-full bg-hotcore-dark px-7 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-button transition hover:-translate-y-1 hover:bg-black"
                >
                  Participar como empresa
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="container px-4 pb-10">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <CardEstatistica
              titulo="Participantes"
              valor={totalParticipantes}
              detalhe="Com pontos aprovados"
              cor="text-hotcore-red"
            />

            <CardEstatistica
              titulo="Pontos de reconhecimento"
              valor={totalPontos.toLocaleString("pt-BR")}
              detalhe="Calculado por ações aprovadas"
              cor="text-hotcore-yellowDark"
            />

            <CardEstatistica
              titulo="Pessoas físicas"
              valor={totalPessoasFisicas}
              detalhe="Participantes individuais"
              cor="text-hotcore-success"
            />

            <CardEstatistica
              titulo="Empresas"
              valor={totalEmpresas}
              detalhe="Parceiros e patrocinadores"
              cor="text-hotcore-dark"
            />
          </div>
        </section>

        <section className="container px-4 pb-10">
          <ListaRanking
            titulo="Ranking geral"
            descricao="A classificação geral reúne pessoas físicas, empresas, patrocinadores, voluntários, membros e apoiadores. A posição representa reconhecimento por contribuição real."
            participantes={rankingGeral}
            vazioTitulo="O Ranking do Bem ainda vai começar"
            vazioDescricao="Assim que as primeiras compras, doações, participações ou parcerias forem aprovadas no banco de dados, os nomes aparecerão aqui automaticamente."
          />
        </section>

        <section className="container px-4 pb-10">
          <div className="grid gap-6 lg:grid-cols-2">
            <ListaRanking
              titulo="Pessoa física"
              descricao="Ranking exclusivo para participantes individuais do Ecossistema Hot Dogueres."
              participantes={rankingPessoaFisica}
              vazioTitulo="Nenhuma pessoa física pontuada ainda"
              vazioDescricao="Os primeiros participantes aparecerão aqui após compras aprovadas, doações confirmadas ou participação validada em ações."
            />

            <ListaRanking
              titulo="Empresas"
              descricao="Ranking exclusivo para empresas, patrocinadores e parceiros."
              participantes={rankingEmpresas}
              vazioTitulo="Nenhuma empresa pontuada ainda"
              vazioDescricao="As empresas parceiras aparecerão aqui após confirmação de patrocínio, cota, apoio ou parceria anual."
            />
          </div>
        </section>

        <section className="container px-4 pb-10">
          <div className="overflow-hidden rounded-3xl bg-hotcore-dark p-6 text-white shadow-soft ring-1 ring-hotcore-border md:p-12">
            <SectionHeader
              label="04 de dezembro de 2027"
              title="Dia do Reconhecimento Solidário"
              description="A proposta é reconhecer publicamente quem mais ajudou ao longo da jornada. A pessoa não ajuda para ganhar algo: ela ajuda pela causa e pode ser homenageada no palco porque suas boas ações foram importantes para o Ecossistema Hot Dogueres."
              centered
            />

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {RECONHECIMENTOS_2027.map((item) => (
                <article
                  key={item.titulo}
                  className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-white/15"
                >
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-hotcore-yellow">
                    {item.titulo}
                  </p>

                  <h3 className="mt-3 font-display text-xl font-black">
                    {item.destaque}
                  </h3>

                  <p className="mt-3 text-sm font-bold leading-relaxed text-white/75">
                    {item.texto}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container px-4 pb-10">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-hotcore-border md:p-8">
              <SectionHeader
                label="Pessoa física"
                title="Como ganhar pontos de reconhecimento"
                description="Pontuação destinada aos participantes individuais: compradores, membros, doadores, voluntários e apoiadores. O objetivo é reconhecer a boa ação, valorizar quem ajuda pela causa e destacar publicamente atitudes que merecem ser lembradas."
              />

              <div className="mt-6 space-y-3">
                {REGRAS_PESSOA_FISICA.map((regra) => (
                  <CardRegraPontuacao
                    key={regra.titulo}
                    regra={regra}
                    variante="pessoa"
                  />
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-hotcore-border md:p-8">
              <SectionHeader
                label="Empresas"
                title="Pontuação para parceiros"
                description="Pontuação destinada a empresas, patrocinadores, apoiadores e parceiros institucionais que fortalecem o impacto social da Hot Dogueres."
              />

              <div className="mt-6 space-y-3">
                {REGRAS_EMPRESAS.map((regra) => (
                  <CardRegraPontuacao
                    key={regra.titulo}
                    regra={regra}
                    variante="empresa"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container px-4 pb-10">
          <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-green-100 md:p-8">
            <SectionHeader
              label="Cálculo e validação"
              title="Como os pontos são calculados"
              description="O sistema soma automaticamente as pontuações de compras, assinaturas e ações aprovadas no banco de dados. Algumas ações especiais podem depender de validação manual da equipe Hot Dogueres."
              centered
            />

            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {ITENS_CALCULO.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-green-50 p-4 ring-1 ring-green-100"
                >
                  <p className="text-sm font-black text-green-700">✓ {item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container px-4 pb-10">
          <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-yellow-200 md:p-8">
            <SectionHeader
              label="Regulamento base"
              title="Regras para o reconhecimento"
              description="Essas regras deixam claro que o Ranking do Bem existe para reconhecer boas ações, homenagear pessoas e empresas no palco e evitar qualquer aparência de sorteio."
              centered
            />

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {REGULAMENTO_RECONHECIMENTO.map((regra, index) => (
                <div
                  key={regra}
                  className="rounded-2xl bg-yellow-50 p-5 ring-1 ring-yellow-100"
                >
                  <p className="text-xs font-black uppercase tracking-wide text-yellow-800">
                    Regra {String(index + 1).padStart(2, "0")}
                  </p>

                  <p className="mt-2 text-sm font-bold leading-relaxed text-hotcore-gray">
                    {regra}
                  </p>
                </div>
              ))}
            </div>

            <p className="mx-auto mt-6 max-w-3xl text-center text-xs font-bold leading-relaxed text-hotcore-gray">
              O regulamento final poderá ser ajustado e publicado antes do
              evento, com critérios detalhados de pontuação, validação,
              presença e reconhecimento.
            </p>
          </div>
        </section>

        <section className="container px-4 pb-12">
          <div className="overflow-hidden rounded-3xl bg-hotcore-dark p-6 text-center text-white shadow-soft ring-1 ring-hotcore-border md:p-12">
            <p className="inline-flex rounded-full bg-hotcore-yellow px-5 py-2 text-xs font-black uppercase tracking-[0.2em] text-hotcore-dark">
              Importante
            </p>

            <h2 className="mx-auto mt-5 max-w-4xl font-display text-3xl font-black leading-tight md:text-5xl">
              Os pontos aparecem após aprovação
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-base font-bold leading-relaxed text-white/75 md:text-lg">
              Compras feitas pelo Mercado Pago devem pontuar somente após o
              pagamento aprovado. Voluntariado, patrocínio, doações, presença e
              ações presenciais podem ser confirmados manualmente pela equipe
              Hot Dogueres.
            </p>

            <p className="mx-auto mt-4 max-w-3xl text-base font-black leading-relaxed text-hotcore-yellow md:text-lg">
              O Ranking do Bem não premia a sorte. Ele reconhece compromisso,
              presença, participação, boas ações e quem ajuda porque acredita
              na causa.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/cadastro?tipo=ranking-do-bem"
                className="inline-flex justify-center rounded-full bg-hotcore-red px-7 py-4 text-sm font-black uppercase tracking-wide text-white shadow-button transition hover:-translate-y-1 hover:bg-hotcore-redDark"
              >
                Quero participar
              </Link>

              <Link
                href="/"
                className="inline-flex justify-center rounded-full bg-white px-7 py-4 text-sm font-black uppercase tracking-wide text-hotcore-dark shadow-button transition hover:-translate-y-1 hover:bg-hotcore-light"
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
