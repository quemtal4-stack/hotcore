"use client";

import Image from "next/image";
import Link from "next/link";
import SetasNavegacao from "@/components/SetasNavegacao";

const NOME_ALBUM = "Álbum Hot Dogueres — Memórias que Alimentam";

function TituloSecao({
  etiqueta,
  titulo,
  descricao,
}: {
  etiqueta: string;
  titulo: string;
  descricao?: string;
}) {
  return (
    <div className="mx-auto mb-8 max-w-3xl text-center">
      <p className="inline-flex rounded-full bg-[#FCEBB6] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#7A4B16]">
        {etiqueta}
      </p>
      <h2 className="mt-4 text-3xl font-black leading-tight text-[#2D2A26] md:text-4xl">
        {titulo}
      </h2>
      {descricao && (
        <p className="mt-4 text-base leading-relaxed text-[#625B52] md:text-lg">
          {descricao}
        </p>
      )}
    </div>
  );
}

export default function ClubeDeMembrosClient() {
  const planos = [
    {
      nome: "Apoiador",
      preco: "R$ 19,90",
      periodo: "/mês",
      destaque: false,
      descricao:
        "Para quem quer fazer parte da comunidade Hot Dogueres, apoiar a causa todos os meses e começar sua jornada no clube.",
      impacto:
        "A Hot Dogueres doa 1 kg de alimento por mês em nome deste membro.",
      beneficios: [
        "Participação no Clube de Membros Hot Dogueres.",
        "Ajuda mensal equivalente a 1 kg de alimento para ações sociais.",
        `Acesso ao ${NOME_ALBUM} em versão digital.`,
        "Desconto exclusivo na Hot Dogueres, quando disponível.",
        "Desconto no livro infantil, quando disponível.",
        "Nome na lista de apoiadores, mediante autorização.",
        "Recebe novidades importantes do clube, campanhas e eventos.",
        "Participa de uma comunidade que ajuda a alimentar famílias, sonhos e histórias.",
        "Contribui para a meta anual de 106 toneladas de alimentos.",
        "Também ajuda ações voltadas a famílias em vulnerabilidade e animais de rua.",
      ],
      botao: "Quero ser Apoiador",
      href: "/clube/cadastro?plano=apoiador",
      label: "Escolher o plano Apoiador do Clube Hot Dogueres",
    },
    {
      nome: "Lenda Solidária",
      preco: "R$ 29,90",
      periodo: "/mês",
      destaque: false,
      descricao:
        "Para quem gosta de acompanhar os eventos, participar da comunidade e ser reconhecido como presença ativa na história Hot Dogueres.",
      impacto:
        "A Hot Dogueres doa 1 kg de alimento por mês em nome deste membro.",
      beneficios: [
        "Todos os benefícios do Plano Apoiador.",
        "Ajuda mensal equivalente a 1 kg de alimento para ações sociais.",
        "Desconto nos ingressos históricos, quando disponíveis.",
        "Crachá digital de Membro Lenda Solidária.",
        "Identificação especial como membro presente nos eventos.",
        "Numeração especial para membros em ações colecionáveis, quando aplicável.",
        "Prioridade em informações sobre calendário, ações e campanhas.",
        "Acesso a bastidores selecionados dos eventos, quando disponíveis.",
        "Reconhecimento como membro ativo da comunidade Hot Dogueres.",
        "Contribui para a meta anual de 106 toneladas de alimentos.",
      ],
      botao: "Quero ser Lenda Solidária",
      href: "/clube/cadastro?plano=lendario",
      label: "Escolher o plano Lenda Solidária do Clube Hot Dogueres",
    },
    {
      nome: "Fundador",
      preco: "R$ 39,90",
      periodo: "/mês",
      destaque: true,
      descricao:
        "Para quem quer carregar o selo de quem ajudou a construir essa fase da Hot Dogueres desde o começo.",
      impacto:
        "A Hot Dogueres doa 1 kg de alimento por mês em nome deste membro.",
      beneficios: [
        "Todos os benefícios do Plano Lenda Solidária.",
        "Ajuda mensal equivalente a 1 kg de alimento para ações sociais.",
        `Selo especial de Fundador no ${NOME_ALBUM}.`,
        "Jogo A História do Hot Dog liberado gratuitamente para jogar, quando disponível.",
        "Ingresso colecionável em eventos selecionados, quando aplicável.",
        "Hot dog do evento, quando disponível.",
        "Participação em enquetes e decisões simbólicas do ecossistema, quando houver.",
        "Acesso a conteúdos especiais da marca.",
        "Possibilidade de visitas acompanhadas a instituições apoiadas, quando houver agenda.",
        "Participação futura em bonificações oficiais sem sorteio, conforme regulamento.",
        "As bonificações poderão considerar presença em eventos, tempo de clube e participação em campanhas.",
        "Contribui para a meta anual de 106 toneladas de alimentos.",
      ],
      botao: "Quero ser Fundador",
      href: "/clube/cadastro?plano=fundador",
      label: "Escolher o plano Fundador do Clube Hot Dogueres",
    },
    {
      nome: "Colecionador",
      preco: "R$ 59,90",
      periodo: "/mês",
      destaque: false,
      descricao:
        "Para quem ama guardar cada fase da Hot Dogueres, colecionar memórias e fazer parte da história digital da marca.",
      impacto:
        "A Hot Dogueres doa 1 kg de alimento por mês em nome deste membro.",
      beneficios: [
        "Todos os benefícios do Plano Fundador.",
        "Ajuda mensal equivalente a 1 kg de alimento para ações sociais.",
        `Acesso ao ${NOME_ALBUM} em versão digital.`,
        "Descontos maiores em produtos colecionáveis, quando disponíveis.",
        "Desconto na compra do álbum físico.",
        "Desconto no álbum premium, quando disponível.",
        "Recebe os ingressos colecionáveis digitais dos eventos Hot Dogueres.",
        "Recebe um ingresso colecionável super especial exclusivo para membros Colecionadores.",
        "Ingresso especial personalizado com o nome do membro, quando aplicável.",
        "Acesso antecipado a novidades de colecionáveis.",
        "Participação em campanhas especiais ligadas à Área do Colecionador.",
        "Nome na lista de membros colecionadores, mediante autorização.",
        "Prioridade em bonificações ligadas a colecionáveis, álbuns e experiências presenciais, conforme regulamento.",
        "Contribui para a meta anual de 106 toneladas de alimentos.",
      ],
      botao: "Quero ser Colecionador",
      href: "/clube/cadastro?plano=colecionador",
      label: "Escolher o plano Colecionador do Clube Hot Dogueres",
    },
    {
      nome: "Guardião",
      preco: "R$ 89,90",
      periodo: "/mês",
      destaque: false,
      descricao:
        "Para quem quer gerar um impacto social maior todos os meses e ser lembrado como guardião da campanha.",
      impacto:
        "A Hot Dogueres doa 3 kg de alimentos por mês em nome deste membro.",
      beneficios: [
        "Todos os benefícios do Plano Fundador.",
        "Impacto solidário ampliado com 3 kg de alimentos por mês.",
        "Reconhecimento como Guardião da campanha de alimentos.",
        `Prioridade na compra do álbum físico ${NOME_ALBUM}, quando disponível.`,
        "Desconto no álbum premium, quando disponível.",
        "Nome em destaque nas ações solidárias, mediante autorização.",
        "Prioridade em campanhas sociais e convites especiais.",
        "Ingresso colecionável em eventos selecionados.",
        "Acesso a conteúdos especiais sobre o impacto social da Hot Dogueres.",
        "Possibilidade de visitas acompanhadas a instituições apoiadas, quando houver agenda.",
        "Plano ideal para quem quer ajudar mais famílias ao longo do ano.",
        "Prioridade ampliada em bonificações presenciais, ações solidárias e reconhecimentos especiais, conforme regulamento.",
        "Contribui de forma reforçada para a meta anual de 106 toneladas de alimentos.",
      ],
      botao: "Quero ser Guardião",
      href: "/clube/cadastro?plano=guardiao",
      label: "Escolher o plano Guardião do Clube Hot Dogueres",
    },
    {
      nome: "Eternizado",
      preco: "R$ 499,90",
      periodo: "/ano",
      destaque: false,
      descricao:
        "Para quem quer eternizar o nome na história social da Hot Dogueres e apoiar uma causa com propósito durante o ano.",
      impacto:
        "No plano anual, a Hot Dogueres viabiliza 1 cesta básica em nome deste membro.",
      beneficios: [
        "Todos os benefícios principais dos Planos Fundador, Colecionador e Guardião.",
        "Doação anual equivalente a uma cesta básica destinada a uma família em vulnerabilidade.",
        `Nome em página especial do ${NOME_ALBUM}, mediante autorização.`,
        "Certificado de Membro Eternizado.",
        "Ingresso colecionável especial.",
        "Camisa oficial do evento ou da Hot Dogueres, quando disponível.",
        "Livro digital gratuito, quando disponível.",
        "Desconto especial no livro físico.",
        "Hot dog do evento, quando disponível.",
        "Prioridade máxima em campanhas, novidades, ações especiais e eventos.",
        "Prioridade máxima em bonificações oficiais do Clube, especialmente ligadas a presença em eventos, história da marca e reconhecimento público, conforme regulamento.",
        "Reconhecimento como membro eternizado da história Hot Dogueres.",
        "Uma cesta básica anual será destinada a uma família em situação de vulnerabilidade.",
        "Parte da assinatura também contribui com ações voltadas a animais de rua.",
      ],
      botao: "Quero ser Eternizado",
      href: "/clube/cadastro?plano=eternizado",
      label: "Escolher o plano Eternizado do Clube Hot Dogueres",
    },
  ];

  const impactos = [
    "Meta anual: 106 toneladas de alimentos",
    "Apoiador: 1 kg de alimento por mês",
    "Lenda Solidária: 1 kg de alimento por mês",
    "Fundador: 1 kg de alimento por mês",
    "Colecionador: 1 kg de alimento por mês",
    "Guardião: 3 kg de alimentos por mês",
    "Eternizado: 1 cesta básica anual",
    "Feiras de Tecnologia: entrada solidária de 1 kg de alimento",
    "Famílias ajudadas: em breve",
    "Animais de rua apoiados: em breve",
  ];

  const beneficiosGerais = [
    "Acesso ao álbum digital",
    "Desconto no álbum físico, quando disponível",
    "Desconto no álbum premium, quando disponível",
    "Nome em página especial do álbum no Plano Eternizado",
    "Selo especial no álbum para membros Fundadores",
    "Descontos na Hot Dogueres",
    "Desconto em ingressos históricos",
    "Acesso a novidades",
    "Bastidores da marca",
    "Ingresso colecionável",
    "Ingresso colecionável especial para membros Colecionadores",
    "Crachá digital de membro",
    "Reconhecimento na comunidade, mediante autorização",
    "Hot dog do evento, quando disponível",
    "Jogo liberado a partir do Plano Fundador",
    "Livro digital gratuito no Plano Eternizado",
    "Desconto no livro físico",
    "Camisa oficial em plano especial",
    "Certificado de membro",
    "Apoio mensal com alimentos",
    "Apoio a famílias vulneráveis",
    "Apoio a animais de rua",
    "Futuro acesso online aos eventos",
    "Participação em campanhas e ações especiais",
    "Bonificações oficiais sem sorteio a partir do Plano Fundador",
    "Contribuição para a meta de 106 toneladas",
  ];

  const destaquesClube = [
    {
      icone: "🥫",
      titulo: "Alimento todo mês",
      texto: "Cada plano contribui com alimentos que entram na meta solidária anual.",
    },
    {
      icone: "🎟️",
      titulo: "Colecionáveis",
      texto: "Ingressos digitais, itens especiais e experiências ligadas ao universo Hot Dogueres.",
    },
    {
      icone: "📖",
      titulo: "Álbum de memórias",
      texto: `${NOME_ALBUM} guarda ingressos, eventos, membros e histórias solidárias.`,
    },
    {
      icone: "❤️",
      titulo: "Impacto real",
      texto: "O clube fortalece ações para famílias, crianças, animais e projetos sociais.",
    },
  ];

  const regrasBonificacoes = [
    "As bonificações oficiais não são sorteios.",
    "Podem começar a partir do Plano Fundador.",
    "Poderão considerar tempo de clube, presença em eventos e participação em campanhas.",
    "Algumas bonificações poderão exigir presença física em eventos oficiais.",
    "Cada ação deverá ter regulamento próprio antes de ser divulgada.",
    "O pagamento em dia pode ser critério, mas não garante automaticamente uma bonificação.",
  ];

  const classeCardPlano = (nome: string) => {
    const posicoes: Record<string, string> = {
      Apoiador: "xl:col-start-1 xl:row-start-1",
      "Lenda Solidária": "xl:col-start-3 xl:row-start-1",
      Fundador: "xl:col-start-2 xl:row-start-1",
      Colecionador: "xl:col-start-1 xl:row-start-2",
      Guardião: "xl:col-start-2 xl:row-start-2",
      Eternizado: "xl:col-start-3 xl:row-start-2",
    };

    return posicoes[nome] || "";
  };

  return (
    <>
      <SetasNavegacao
        anterior="/ranking-do-bem"
        proxima="/area-do-colecionador"
        labelAnterior="Voltar para Ranking do Bem"
        labelProxima="Ir para Área do Colecionador"
      />

      <main className="min-h-screen overflow-x-hidden bg-[#FDF5E6] text-[#2D2A26]">
        <section className="px-4 pb-14 pt-8 sm:px-6 md:pb-20 md:pt-12">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/"
                className="rounded-full border border-[#E9DDC9] bg-white px-4 py-2.5 text-sm font-bold text-[#514A42] transition hover:bg-[#FFF8EC]"
              >
                ← Voltar ao início
              </Link>
              <Link
                href="#planos"
                className="rounded-full bg-[#2D2A26] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#514A42]"
              >
                Conhecer os planos →
              </Link>
            </div>

            <div className="grid overflow-hidden rounded-[2rem] border border-[#E9DDC9] bg-white shadow-[0_18px_60px_rgba(45,42,38,0.10)] lg:grid-cols-[1.05fr_0.95fr]">
              <div className="flex flex-col justify-center p-6 sm:p-9 md:p-12">
                <p className="w-fit rounded-full bg-[#FCEBB6] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#7A4B16]">
                  Clube de Membros Hot Dogueres
                </p>

                <h1 className="mt-5 text-4xl font-black leading-[1.08] text-[#2D2A26] md:text-6xl">
                  Benefícios para você. Impacto real para quem precisa.
                </h1>

                <p className="mt-5 text-base leading-relaxed text-[#625B52] md:text-lg">
                  Faça parte de uma comunidade que apoia a Hot Dogueres,
                  fortalece projetos culturais, ajuda famílias em estado de
                  vulnerabilidade e contribui com ações voltadas aos animais de
                  rua.
                </p>

                <p className="mt-5 text-lg font-black text-[#C44A3D] md:text-xl">
                  Mais do que um clube, uma comunidade que alimenta histórias.
                </p>

                <div className="mt-6 rounded-2xl border-l-4 border-[#D94A3C] bg-[#FFF8EC] p-5">
                  <p className="text-sm font-bold leading-relaxed text-[#514A42] md:text-base">
                    Uma assinatura ajuda a construir eventos, histórias, jogos,
                    livros, colecionáveis, álbuns e ações sociais.
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="#planos"
                    className="rounded-full bg-[#D94A3C] px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#B93B31]"
                  >
                    Ver planos
                  </Link>
                  <Link
                    href="#proposito"
                    className="rounded-full border border-[#E9DDC9] bg-white px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-[#514A42] transition hover:bg-[#FFF8EC]"
                  >
                    Entender o propósito
                  </Link>
                </div>
              </div>

              <div className="relative flex min-h-[360px] flex-col justify-end overflow-hidden bg-gradient-to-br from-[#FFF1B8] via-[#F7ECD8] to-[#E7DDEB] p-4 sm:min-h-[440px] sm:p-6">
                <div className="pointer-events-none absolute left-[12%] top-[10%] h-40 w-40 rounded-full bg-[#F2B705]/25 blur-3xl sm:h-56 sm:w-56" />
                <div className="pointer-events-none absolute right-[8%] top-[12%] h-44 w-44 rounded-full bg-[#D94A3C]/20 blur-3xl sm:h-60 sm:w-60" />
                <div className="pointer-events-none absolute bottom-12 left-1/2 h-20 w-[85%] -translate-x-1/2 rounded-full bg-[#2D2A26]/15 blur-2xl" />

                <div className="relative z-10 flex min-h-[300px] items-end justify-center gap-0 sm:min-h-[360px]">
                  <div className="flex h-[270px] w-[48%] items-end justify-center sm:h-[340px]">
                    <Image
                      src="/images/personagens/mestre-dogueiro-heroi-sem-fundo.png"
                      alt="Herói aventureiro da Hot Dogueres, guardião do sabor"
                      width={900}
                      height={1100}
                      priority
                      unoptimized
                      className="h-full w-full scale-125 object-contain object-bottom drop-shadow-[0_18px_18px_rgba(45,42,38,0.25)]"
                    />
                  </div>

                  <div className="flex h-[260px] w-[50%] items-end justify-center sm:h-[330px]">
                    <Image
                      src="/images/personagens/robo-vilao-hotdog.png"
                      alt="Vilão robótico das histórias Hot Dogueres"
                      width={1200}
                      height={1200}
                      priority
                      unoptimized
                      className="h-full w-full -scale-x-100 scale-150 object-contain object-bottom drop-shadow-[0_18px_18px_rgba(45,42,38,0.28)]"
                    />
                  </div>
                </div>

                <div className="relative z-20 mx-auto mt-2 flex w-full max-w-md justify-between gap-2">
                  <span className="rounded-full border border-white/70 bg-white/90 px-3 py-2 text-center text-[10px] font-black uppercase tracking-wide text-[#7A4B16] shadow-sm sm:text-xs">
                    Guardião do sabor
                  </span>
                  <span className="rounded-full border border-white/20 bg-[#2D2A26] px-3 py-2 text-center text-[10px] font-black uppercase tracking-wide text-[#FCEBB6] shadow-sm sm:text-xs">
                    Vilão das histórias
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ["106 toneladas", "meta anual de alimentos"],
                ["Todo mês", "apoio solidário recorrente"],
                ["Memórias", "álbum, coleção e histórias"],
              ].map(([destaque, texto]) => (
                <div
                  key={destaque}
                  className="rounded-2xl border border-[#E9DDC9] bg-white p-5 text-center shadow-sm"
                >
                  <p className="text-xl font-black text-[#C44A3D]">
                    {destaque}
                  </p>
                  <p className="mt-1 text-sm text-[#625B52]">{texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="proposito" className="px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#E9DDC9] bg-white p-6 shadow-sm md:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#C44A3D]">
                  Mais que um clube
                </p>
                <h2 className="mt-3 text-3xl font-black leading-tight text-[#2D2A26] md:text-4xl">
                  Uma causa construída com alimento, cuidado e comunidade.
                </h2>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[#625B52] md:text-lg">
                <p>
                  Ao assinar o Clube de Membros Hot Dogueres, você recebe
                  benefícios exclusivos e também participa de uma corrente do
                  bem.
                </p>
                <p>
                  Cada assinatura ajuda famílias em estado de vulnerabilidade,
                  animais de rua e contribui para que a Hot Dogueres continue
                  criando eventos, livros, jogos, álbuns e experiências para a
                  comunidade.
                </p>
                <p className="font-black text-[#C44A3D]">
                  Na Hot Dogueres, o apoio de cada membro ajuda a transformar
                  uma ideia simples em uma história grande.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {destaquesClube.map((item) => (
                <article
                  key={item.titulo}
                  className="rounded-2xl border border-[#E9DDC9] bg-[#FDF9F1] p-5 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCEBB6] text-3xl">
                    {item.icone}
                  </span>
                  <h3 className="mt-4 text-lg font-black text-[#2D2A26]">
                    {item.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
                    {item.texto}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#E9DDC9] bg-[#F7ECD8] p-6 md:p-10">
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#C44A3D]">
                  Álbum oficial
                </p>
                <h2 className="mt-3 text-3xl font-black leading-tight text-[#2D2A26] md:text-4xl">
                  {NOME_ALBUM}
                </h2>
              </div>

              <div className="space-y-4 text-base font-medium leading-relaxed text-[#625B52] md:text-lg">
                <p>
                  O álbum será uma forma de guardar a trajetória da Hot
                  Dogueres, seus eventos, campanhas, membros, ingressos
                  históricos e ações solidárias.
                </p>
                <p>
                  Cada plano entra nessa memória de um jeito: acesso digital,
                  selos, descontos, prioridade, página especial e reconhecimento
                  para quem ajuda a construir essa história.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  icone: "📱",
                  titulo: "Álbum digital",
                  texto:
                    "Acesso inicial para membros acompanharem memórias, ingressos e registros da comunidade.",
                  cor: "bg-[#E7F0F8]",
                },
                {
                  icone: "📖",
                  titulo: "Álbum físico",
                  texto:
                    "Planos superiores podem ter descontos e prioridade na compra quando estiver disponível.",
                  cor: "bg-[#EAF2E8]",
                },
                {
                  icone: "🏅",
                  titulo: "Selos e nomes",
                  texto:
                    "Fundadores, colecionadores, guardiões e eternizados podem ter reconhecimentos especiais no álbum.",
                  cor: "bg-[#F0EAF7]",
                },
              ].map((item) => (
                <article
                  key={item.titulo}
                  className={`rounded-2xl p-5 ${item.cor}`}
                >
                  <p className="text-3xl">{item.icone}</p>
                  <h3 className="mt-3 text-lg font-black text-[#2D2A26]">
                    {item.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
                    {item.texto}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="planos"
          className="scroll-mt-20 bg-[#F7ECD8] px-4 py-14 sm:px-6 md:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <TituloSecao
              etiqueta="Escolha seu plano"
              titulo="Faça parte do Clube de Membros Hot Dogueres."
              descricao="Todos os planos ajudam a fortalecer a Hot Dogueres, apoiar ações sociais, construir colecionáveis e guardar memórias com propósito."
            />

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {planos.map((plano) => (
                <article
                  key={plano.nome}
                  className={`relative flex flex-col rounded-[1.75rem] border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    plano.destaque
                      ? "border-2 border-[#D94A3C] bg-[#FFF9E8] shadow-[0_16px_40px_rgba(196,74,61,0.18)] xl:scale-[1.03]"
                      : "border-[#E9DDC9] bg-white shadow-sm"
                  } ${classeCardPlano(plano.nome)}`}
                >
                  {plano.destaque && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border-2 border-white bg-[#FCEBB6] px-5 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-[#7A4B16] shadow-md sm:text-xs">
                      Plano em destaque · Fundador
                    </div>
                  )}

                  <div className={plano.destaque ? "pt-5" : ""}>
                    <p
                      className={`text-xs font-black uppercase tracking-[0.14em] ${
                        plano.destaque ? "text-[#A9362C]" : "text-[#7A4B16]"
                      }`}
                    >
                      {plano.destaque
                        ? "Ajude a construir desde o começo"
                        : "Clube Hot Dogueres"}
                    </p>

                    <h3 className="mt-2 text-2xl font-black text-[#2D2A26]">
                      {plano.nome}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#625B52]">
                      {plano.descricao}
                    </p>

                    <div className="mt-5 flex items-end gap-1">
                      <span
                        className={`text-3xl font-black sm:text-4xl ${
                          plano.destaque ? "text-[#C44A3D]" : "text-[#C44A3D]"
                        }`}
                      >
                        {plano.preco}
                      </span>
                      <span className="mb-1 text-sm font-bold text-[#625B52]">
                        {plano.periodo}
                      </span>
                    </div>

                    <div
                      className={`mt-5 rounded-2xl p-4 text-sm font-black leading-relaxed ${
                        plano.destaque
                          ? "bg-[#FCEBB6] text-[#514A42]"
                          : "bg-[#FDF5E6] text-[#514A42]"
                      }`}
                    >
                      {plano.impacto}
                    </div>

                    <ul className="mt-6 space-y-3">
                      {plano.beneficios.map((beneficio, index) => (
                        <li
                          key={`${plano.nome}-beneficio-${index}`}
                          className="flex gap-3 text-sm leading-relaxed text-[#514A42]"
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-black ${
                              plano.destaque
                                ? "bg-[#D94A3C] text-white"
                                : "bg-[#EAF2E8] text-[#47764C]"
                            }`}
                          >
                            ✓
                          </span>
                          <span>{beneficio}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={plano.href}
                    aria-label={plano.label}
                    className={`mt-7 rounded-full px-5 py-3.5 text-center text-xs font-black uppercase tracking-wide transition focus:outline-none focus:ring-4 ${
                      plano.destaque
                        ? "bg-[#D94A3C] text-white shadow-md hover:bg-[#B93B31] focus:ring-[#D94A3C]/20"
                        : "bg-[#F7ECD8] text-[#514A42] hover:bg-[#FCEBB6] focus:ring-[#F2B705]/30"
                    }`}
                  >
                    {plano.botao}
                  </Link>
                </article>
              ))}
            </div>

            <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-[#83796C]">
              Benefícios sujeitos à disponibilidade e às condições informadas
              em cada plano. Menções a experiências futuras dependem de
              estrutura, agenda e regulamento próprio.
            </p>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#E9DDC9] bg-white p-6 shadow-sm md:p-10">
            <TituloSecao
              etiqueta="Impacto social"
              titulo="Sua assinatura transforma histórias."
              descricao="Cada membro ajuda a Hot Dogueres a levar alimento, cuidado e esperança para quem precisa. Parte dos recursos arrecadados será destinada a ações solidárias com famílias em estado de vulnerabilidade e também a iniciativas voltadas ao cuidado de animais de rua."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {impactos.map((impacto, index) => (
                <div
                  key={`impacto-${index}`}
                  className="rounded-2xl border border-[#E9DDC9] bg-[#FDF9F1] p-4 text-center"
                >
                  <p className="text-sm font-black leading-relaxed text-[#514A42]">
                    {impacto}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-center text-sm font-bold text-[#C44A3D]">
              Os números serão atualizados conforme as ações forem realizadas
              pelo Clube de Membros Hot Dogueres.
            </p>
          </div>
        </section>

        <section className="bg-[#F7ECD8] px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#E9DDC9] bg-white p-6 md:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#C44A3D]">
                  Bonificações oficiais
                </p>
                <h2 className="mt-3 text-3xl font-black leading-tight text-[#2D2A26] md:text-4xl">
                  Reconhecimento sem sorteio, com critérios claros.
                </h2>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[#625B52] md:text-lg">
                <p>
                  Para deixar o clube mais justo e evitar complicações com
                  sorteios, futuras premiações e reconhecimentos poderão
                  acontecer como bonificações oficiais.
                </p>
                <p>
                  Essas bonificações poderão considerar presença em eventos,
                  tempo de participação, histórico como membro, engajamento em
                  campanhas e regras específicas divulgadas previamente.
                </p>
                <p className="font-black text-[#C44A3D]">
                  Bonificação não é sorteio. Cada ação deverá ter regulamento
                  próprio antes de ser anunciada.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {regrasBonificacoes.map((regra, index) => (
                <div
                  key={`regra-${index}`}
                  className="rounded-2xl bg-[#FFF8EC] p-5 text-sm font-bold leading-relaxed text-[#514A42]"
                >
                  {regra}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#E9DDC9] bg-[#F7ECD8] p-6 md:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#C44A3D]">
                  Experiências exclusivas
                </p>
                <h2 className="mt-3 text-3xl font-black leading-tight text-[#2D2A26] md:text-4xl">
                  Futuramente, acesso online aos eventos.
                </h2>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[#625B52] md:text-lg">
                <p>
                  Futuramente, os membros poderão ter acesso online a conteúdos
                  exclusivos, bastidores e transmissões dos eventos da Hot
                  Dogueres, quando houver estrutura técnica disponível.
                </p>
                <p>
                  Essa experiência será oferecida dentro da{" "}
                  <strong>Área do Membro Online</strong>, sem vínculo com espaço
                  físico exclusivo no local do evento.
                </p>
                <p className="font-black text-[#C44A3D]">
                  Não será uma área VIP física. Será uma experiência digital
                  exclusiva para membros, quando disponível.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#D94A3C]/20 bg-[#FFE99A] p-6 text-[#D94A3C] shadow-lg md:p-10">
            <TituloSecao
              etiqueta="Benefícios do clube"
              titulo="O que você encontra no Clube."
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {beneficiosGerais.map((beneficio, index) => (
                <div
                  key={`beneficio-geral-${index}`}
                  className="rounded-2xl border border-[#D94A3C]/20 bg-[#FFF1B8] p-4"
                >
                  <p className="text-sm font-bold leading-relaxed text-[#D94A3C]">
                    {beneficio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="entrar-para-o-clube"
          className="px-4 pb-20 pt-8 sm:px-6 md:pb-24"
        >
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#2D2A26] p-6 text-center text-white shadow-xl md:p-12">
            <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#FCEBB6]">
              Entre para o Clube
            </p>

            <h2 className="mx-auto mt-5 max-w-4xl text-3xl font-black leading-tight md:text-5xl">
              Escolha seu plano e faça parte dessa construção.
            </h2>

            <div className="mx-auto mt-6 max-w-4xl space-y-4 text-base leading-relaxed text-white/80 md:text-lg">
              <p>
                Ao entrar para o Clube de Membros Hot Dogueres, você recebe
                benefícios exclusivos e ajuda uma marca local a crescer com
                propósito, solidariedade e compromisso com a comunidade.
              </p>
              <p className="font-black text-white">
                Benefícios para você.
                <br />
                Alimento para famílias.
                <br />
                Cuidado para animais de rua.
                <br />
                Memórias no álbum.
                <br />
                Força para nossos eventos e projetos.
              </p>
            </div>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="#planos"
                className="rounded-full bg-[#FCEBB6] px-7 py-4 text-sm font-black uppercase tracking-wide text-[#2D2A26] transition hover:-translate-y-0.5 hover:bg-[#F2B705]"
              >
                Escolher meu plano
              </Link>
              <Link
                href="/nossa-historia"
                className="rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:bg-white/20"
              >
                Conhecer nossa história
              </Link>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-white/60">
              Os botões dos planos já levam ao cadastro do Clube de Membros.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
