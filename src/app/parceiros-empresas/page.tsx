import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import styles from "./parceirosEmpresas.module.css";
import SetasNavegacao from "@/components/SetasNavegacao";

type Patrocinador = {
  nome: string;
  categoria: string;
  logo: string;
  posicao: number;
};

const patrocinadores: Patrocinador[] = [];

const anoPrograma = 2027;
const dataFestival = "04 de dezembro de 2027";

export const metadata: Metadata = {
  title: "Programa de Parcerias Empresariais | Hot Dogueres",
  description:
    "Faça parte do Programa de Parcerias Empresariais Hot Dogueres. Empresas unidas em uma grande corrente do bem, apoiando projetos sociais, educacionais, ambientais e de proteção animal.",
};

const modalidades = [
  {
    titulo: "Parceiro Anual — Alimentação",
    vagas: "8 vagas",
    investimento: "R$ 10.000/mês",
    descricao:
      "Presença contínua durante o ano, participação no ecossistema e acesso aos benefícios previstos para a categoria.",
    emoji: "🥫",
  },
  {
    titulo: "Patrocínio Especial — Alimentação",
    vagas: "1 vaga",
    investimento: "R$ 150.000",
    descricao:
      "Participação concentrada em uma ação, evento ou projeto específico de grande impacto.",
    emoji: "🍴",
  },
  {
    titulo: "Parceiro Anual — Alimentação Animal",
    vagas: "10 vagas",
    investimento: "R$ 8.000/mês",
    descricao:
      "Parceria voltada às ações de proteção animal, aquisição de ração e projetos relacionados.",
    emoji: "🐾",
  },
  {
    titulo: "Patrocínio Especial — Alimentação Animal",
    vagas: "1 vaga",
    investimento: "R$ 120.000",
    descricao:
      "Patrocínio especial para ações voltadas aos animais, conforme planejamento e disponibilidade.",
    emoji: "🐶",
  },
  {
    titulo: "Parceiros por Permuta",
    vagas: "Limitado",
    investimento: "Conforme negociação",
    descricao:
      "Fornecimento de produtos ou serviços para eventos, projetos sociais, escolas ou ações específicas.",
    emoji: "🔄",
  },
  {
    titulo: "Vaga por Pontos",
    vagas: "Conforme regulamento",
    investimento: "Por desempenho",
    descricao:
      "Oportunidade conquistada pelo desempenho no Programa de Pontos Hot Dogueres.",
    emoji: "🏆",
  },
];

const pontos = [
  { titulo: "Participação", descricao: "Presença de representantes nos eventos e projetos.", emoji: "🤝" },
  { titulo: "Impacto Social", descricao: "Participação em ações sociais e solidárias.", emoji: "❤️" },
  { titulo: "Educação", descricao: "Apoio e participação em projetos educacionais.", emoji: "🎓" },
  { titulo: "Proteção Animal", descricao: "Envolvimento nas ações voltadas aos animais.", emoji: "🐾" },
  { titulo: "Meio Ambiente", descricao: "Participação em projetos ambientais e sustentáveis.", emoji: "🌱" },
  { titulo: "Tecnologia", descricao: "Apoio e participação em iniciativas de inovação.", emoji: "🤖" },
  { titulo: "Compromisso", descricao: "Cumprimento das obrigações e pagamentos dentro dos prazos.", emoji: "⏰" },
  { titulo: "Envolvimento", descricao: "Participação em diferentes projetos ao longo do ano.", emoji: "🚀" },
];

const passos = [
  {
    numero: "01",
    titulo: "Escolha sua modalidade",
    descricao:
      "Defina se sua empresa deseja uma parceria anual, patrocínio especial, patrocínio por evento ou participação por permuta.",
  },
  {
    numero: "02",
    titulo: "Conheça a proposta",
    descricao:
      "Nossa equipe apresenta detalhes da modalidade escolhida, benefícios, condições comerciais e regras de participação.",
  },
  {
    numero: "03",
    titulo: "Formalize a parceria",
    descricao:
      "Após aprovação, a parceria é formalizada por contrato, com assinatura digital ou assinatura em cartório, conforme o caso.",
  },
  {
    numero: "04",
    titulo: "Receba boletos e notas fiscais",
    descricao:
      "A empresa realiza seu cadastro para emissão de boletos, notas fiscais mensais e controle financeiro da parceria.",
  },
  {
    numero: "05",
    titulo: "Acompanhe sua empresa",
    descricao:
      "A empresa poderá acompanhar sua participação, pontuação e evolução dentro da Área do Parceiro HotCore.",
  },
];

const formatos = [
  {
    titulo: "Parceiro Anual",
    descricao: "Presença durante o período contratado, com participação no ecossistema, benefícios previstos, programa de pontos e acompanhamento pela Área do Parceiro.",
    icone: "📅",
  },
  {
    titulo: "Por Evento",
    descricao: "A empresa apoia uma ação, projeto ou evento específico. O valor varia conforme o tamanho, formato e necessidade do evento.",
    icone: "🎪",
  },
  {
    titulo: "Por Permuta",
    descricao: "Parcerias com fornecimento de produtos ou serviços, como água mineral, sucos, alimentação, ração, brindes, estrutura ou apoio operacional.",
    icone: "🔄",
  },
];

const beneficios = [
  { titulo: "Exposição da marca", descricao: "Presença institucional nos canais, ações e materiais relacionados ao programa.", icone: "📣" },
  { titulo: "Área do Parceiro", descricao: "Acompanhamento da empresa, participação, pagamentos, pontos e histórico.", icone: "📊" },
  { titulo: "Programa de pontos", descricao: "Empresas acumulam pontos por participação, impacto social, compromisso e envolvimento.", icone: "🏆" },
  { titulo: "Impacto social", descricao: "Participação em uma corrente do bem envolvendo pessoas, empresas, escolas e comunidades.", icone: "❤️" },
];

const planos = [
  { modalidade: "Parceiro Anual — Alimentação", vagas: "8", investimento: "R$ 10.000/mês", formato: "Anual", icone: "🥫" },
  { modalidade: "Patrocínio Especial — Alimentação", vagas: "1", investimento: "R$ 150.000", formato: "Especial", icone: "🍴" },
  { modalidade: "Vaga por Pontos — Alimentação", vagas: "1", investimento: "Conforme regulamento", formato: "Desempenho", icone: "🏆" },
  { modalidade: "Parceiro Anual — Alimentação Animal", vagas: "10", investimento: "R$ 8.000/mês", formato: "Anual", icone: "🐾" },
  { modalidade: "Patrocínio Especial — Alimentação Animal", vagas: "1", investimento: "R$ 120.000", formato: "Especial", icone: "🐶" },
  { modalidade: "Vaga por Pontos — Alimentação Animal", vagas: "1", investimento: "Conforme regulamento", formato: "Desempenho", icone: "🏆" },
  { modalidade: "Parceiros por Permuta", vagas: "Limitado", investimento: "Conforme negociação", formato: "Permuta", icone: "🔄" },
];

function CardCartoonParcerias() {
  return (
    <section className={styles.partnerCartoonSection}>
      <div className={styles.container}>
        <div className={styles.partnerCartoonCard}>
          <div className={styles.partnerCartoonGlowOne} />
          <div className={styles.partnerCartoonGlowTwo} />

          <div className={styles.partnerCartoonGrid}>
            <div className={styles.partnerCartoonArt}>
              <div className={styles.cartoonScene}>
                <div className={styles.sun}>☀️</div>
                <div className={styles.cloudOne}>☁️</div>
                <div className={styles.cloudTwo}>☁️</div>

                <div className={styles.businessBuilding}>
                  <div className={styles.buildingTop}>HOTCORE</div>
                  <div className={styles.windowGrid}>
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className={styles.buildingDoor} />
                </div>

                <div className={styles.communityHouse}>
                  <div className={styles.houseRoof} />
                  <div className={styles.houseBody}>
                    <span>❤️</span>
                  </div>
                </div>

                <div className={styles.handshakeBubble}>🤝</div>

                <div className={styles.impactTokens}>
                  <span>🥫</span>
                  <span>🐾</span>
                  <span>🎓</span>
                  <span>🌱</span>
                  <span>🤖</span>
                </div>

                <div className={styles.cartoonGround} />
              </div>
            </div>

            <div className={styles.partnerCartoonContent}>
              <span className={styles.partnerCartoonBadge}>🤝 Programa de Parcerias Empresariais</span>

              <h1>Empresas unidas para transformar vidas</h1>

              <p>
                Sua marca pode participar do Ecossistema Hot Dogueres apoiando
                ações sociais, projetos educacionais, proteção animal, meio
                ambiente, tecnologia e eventos solidários.
              </p>

              <div className={styles.partnerCartoonHighlights}>
                <div>
                  <strong>📣 Visibilidade</strong>
                  <span>Marca presente nas ações e campanhas.</span>
                </div>
                <div>
                  <strong>❤️ Impacto real</strong>
                  <span>Ajuda direta para pessoas, animais e comunidades.</span>
                </div>
                <div>
                  <strong>🏆 Reconhecimento</strong>
                  <span>Programa de pontos e destaque para parceiros.</span>
                </div>
              </div>

              <div className={styles.partnerCartoonActions}>
                <Link href="/cadastro-parceiro" className={`${styles.btn} ${styles.btnPrimary}`}>
                  Quero cadastrar minha empresa
                </Link>

                <a href="#planos" className={`${styles.btn} ${styles.btnOutlineDark}`}>
                  Ver cotas e oportunidades
                </a>
              </div>

              <p className={styles.partnerCartoonNote}>
                Parcerias anuais, por evento ou por permuta. Cada empresa pode
                escolher a melhor forma de participar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <span className="mb-3 inline-block text-sm font-black uppercase tracking-wider text-hotcore-red">
        {label}
      </span>
      <h2 className="mb-4 font-display text-3xl font-black leading-tight text-hotcore-dark md:text-5xl">
        {title}
      </h2>
      {description && <p className="text-lg font-bold text-hotcore-gray">{description}</p>}
    </div>
  );
}

export default function ParceirosEmpresasPage() {
  const anoAtual = new Date().getFullYear();

  return (
    <main className={`${styles.page} bg-white text-hotcore-dark`}>
      <SetasNavegacao
        anterior="/impacto-social"
        proxima="/cadastro-parceiro"
        labelAnterior="Voltar para Impacto Social"
        labelProxima="Ir para Cadastro de Parceiro"
      />

      <div className="bg-hotcore-dark py-2.5 text-center text-sm font-bold text-white">
        Programa de Parcerias Empresariais Hot Dogueres{" "}
        <strong className="text-hotcore-yellow">{anoPrograma}</strong>
      </div>

      <CardCartoonParcerias />

      <section className="py-16 md:py-20">
        <div className="container">
          <div className="relative z-10 -mt-24 max-w-4xl rounded-2xl bg-white p-8 text-center shadow-soft md:-mt-28 md:p-10">
            <h2 className="mb-4 font-display text-3xl font-black text-hotcore-red md:text-4xl">
              Sua empresa dentro do Ecossistema Hot Dogueres
            </h2>
            <p className="text-lg font-bold text-hotcore-gray">
              A parceria não é apenas uma cota de mídia. É uma participação
              contínua na construção de ações, projetos e experiências que geram
              visibilidade, relacionamento, impacto e reconhecimento público.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-hotcore-light py-16 md:py-20">
        <div className="container">
          <SectionHeader
            label="Como funciona"
            title="Um programa empresarial anual, por evento ou por permuta"
            description="A empresa pode participar de forma contínua durante o ano, apoiar eventos específicos ou contribuir por meio de produtos e serviços negociados conforme cada projeto."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {formatos.map((formato) => (
              <article
                key={formato.titulo}
                className="group rounded-2xl border border-hotcore-border bg-white p-7 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-hotcore-yellow/20 text-3xl">
                  {formato.icone}
                </div>
                <h3 className="mb-3 font-display text-xl font-black text-hotcore-dark">
                  {formato.titulo}
                </h3>
                <p className="font-bold leading-relaxed text-hotcore-gray">
                  {formato.descricao}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container">
          <SectionHeader
            label="Benefícios"
            title="Por que participar?"
            description="A empresa parceira se conecta a projetos reais, acompanha sua participação e pode ser reconhecida publicamente pelo seu envolvimento."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {beneficios.map((beneficio) => (
              <article
                key={beneficio.titulo}
                className="rounded-2xl border border-hotcore-border bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="mb-4 text-4xl">{beneficio.icone}</div>
                <h3 className="mb-2 font-display text-lg font-black text-hotcore-dark">
                  {beneficio.titulo}
                </h3>
                <p className="text-sm font-bold leading-relaxed text-hotcore-gray">
                  {beneficio.descricao}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-hotcore-light py-16 md:py-20" id="pontos">
        <div className="container">
          <SectionHeader
            label="Programa de Pontos"
            title="Como sua empresa pode ganhar pontos?"
            description="O Programa de Pontos Hot Dogueres valoriza empresas que participam, cumprem seus compromissos e se envolvem de verdade nas ações do ecossistema."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pontos.map((item) => (
              <article
                key={item.titulo}
                className="rounded-2xl border border-hotcore-border bg-white p-6 shadow-card"
              >
                <div className="mb-3 text-4xl">{item.emoji}</div>
                <h3 className="mb-2 font-display text-lg font-black text-hotcore-dark">
                  {item.titulo}
                </h3>
                <p className="text-sm font-bold leading-relaxed text-hotcore-gray">
                  {item.descricao}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border-l-4 border-hotcore-yellow bg-hotcore-yellow/10 p-6 text-sm font-bold text-yellow-800">
            Os pontos individuais das empresas não precisam ser divulgados
            publicamente. O ranking público pode apresentar posições como 1º,
            2º e 3º lugar, mantendo a disputa saudável até o final da temporada.
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-hotcore-dark to-[#343434] p-8 text-white shadow-soft md:p-12">
            <h3 className="mb-4 font-display text-3xl font-black">
              Uma disputa saudável durante todo o ano
            </h3>
            <p className="mb-8 max-w-3xl text-lg font-bold text-white/80">
              Cada empresa poderá acompanhar sua própria evolução por meio da
              Área do Parceiro HotCore. O melhor desempenho será reconhecido no
              grande momento do ecossistema:{" "}
              <strong className="text-hotcore-yellow">Festival Cultural Hot Dogueres</strong>, com
              previsão para <strong>{dataFestival}</strong>.
            </p>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { posicao: "🥇 1º lugar", descricao: "Empresa com melhor desempenho" },
                { posicao: "🥈 2º lugar", descricao: "Destaque de participação" },
                { posicao: "🥉 3º lugar", descricao: "Destaque de envolvimento" },
              ].map((item) => (
                <div
                  key={item.posicao}
                  className="flex items-center justify-between rounded-2xl bg-white/10 p-5 backdrop-blur-sm sm:flex-col sm:items-start sm:gap-1"
                >
                  <span className="font-black">{item.posicao}</span>
                  <small className="text-sm text-white/70">{item.descricao}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-hotcore-light py-16 md:py-20" id="planos">
        <div className="container">
          <SectionHeader
            label="Cotas e oportunidades"
            title="Escolha como sua marca quer fazer parte"
            description="As vagas são limitadas. A disponibilidade poderá ser atualizada conforme as adesões realizadas."
          />

          <div className="overflow-x-auto rounded-2xl bg-white shadow-soft">
            <table className="w-full min-w-[800px] border-collapse">
              <thead>
                <tr className="bg-hotcore-dark text-left text-white">
                  <th className="p-5 text-xs font-black uppercase tracking-wide">Modalidade</th>
                  <th className="p-5 text-xs font-black uppercase tracking-wide">Vagas</th>
                  <th className="p-5 text-xs font-black uppercase tracking-wide">Investimento</th>
                  <th className="p-5 text-xs font-black uppercase tracking-wide">Formato</th>
                </tr>
              </thead>
              <tbody>
                {planos.map((plano) => (
                  <tr key={plano.modalidade} className="border-b border-hotcore-border last:border-b-0">
                    <td className="p-5 font-bold text-hotcore-dark">
                      <span className="mr-2">{plano.icone}</span>
                      <strong className="text-hotcore-red">{plano.modalidade}</strong>
                    </td>
                    <td className="p-5 font-bold text-hotcore-gray">{plano.vagas}</td>
                    <td className="p-5 font-bold text-hotcore-gray">{plano.investimento}</td>
                    <td className="p-5">
                      <span className="inline-block rounded-full bg-hotcore-yellow/20 px-3 py-1 text-xs font-black text-yellow-800">
                        {plano.formato}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-2xl border-l-4 border-hotcore-yellow bg-hotcore-yellow/10 p-6 text-sm font-bold text-yellow-800">
            A parceria anual foi pensada para empresas que desejam construir
            presença contínua ao longo de {anoPrograma}. Empresas que aderirem
            após janeiro poderão regularizar os meses já transcorridos no
            momento da assinatura, conforme as regras comerciais do programa.
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" id="fazer-parte">
        <div className="container">
          <SectionHeader
            label="Como fazer parte"
            title="Próximos passos da parceria"
            description="O processo é simples, organizado e preparado para empresas que precisam de contrato, cadastro e emissão de notas fiscais mensais."
          />

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              {passos.map((passo) => (
                <article key={passo.numero} className="flex gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-hotcore-red text-lg font-black text-white">
                    {passo.numero}
                  </div>
                  <div>
                    <h3 className="mb-1 font-display text-xl font-black text-hotcore-dark">
                      {passo.titulo}
                    </h3>
                    <p className="font-bold leading-relaxed text-hotcore-gray">
                      {passo.descricao}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <aside className="rounded-2xl border border-hotcore-border bg-white p-8 shadow-card">
              <div className="mb-4 text-4xl">📄</div>
              <h3 className="mb-4 font-display text-2xl font-black text-hotcore-dark">
                Cadastro empresarial
              </h3>
              <p className="mb-4 font-bold leading-relaxed text-hotcore-gray">
                Para participar, a empresa precisará realizar um cadastro com os
                dados necessários para contrato, faturamento e emissão das notas
                fiscais.
              </p>
              <p className="mb-6 font-bold leading-relaxed text-hotcore-gray">
                A partir da aprovação, a marca entra para o Ecossistema Hot
                Dogueres e poderá acompanhar sua participação, pontos e
                benefícios.
              </p>

              <Link
                href="/cadastro-parceiro"
                className="mb-3 block w-full rounded-button bg-hotcore-red px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-button transition hover:bg-hotcore-redDark"
              >
                Iniciar cadastro da empresa
              </Link>

              <a
                href="#planos"
                className="block w-full rounded-button border-2 border-hotcore-border bg-hotcore-light px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-hotcore-dark transition hover:bg-hotcore-yellow/20"
              >
                Ver modalidades disponíveis
              </a>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-hotcore-light py-16 md:py-20" id="patrocinadores">
        <div className="container">
          <SectionHeader
            label="Área dos patrocinadores"
            title="Empresas que já fazem parte"
            description="As empresas poderão ser exibidas conforme a ordem de cadastro, assinatura ou ativação da parceria."
          />

          {patrocinadores.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {patrocinadores.map((patrocinador) => (
                <div
                  key={`${patrocinador.nome}-${patrocinador.posicao}`}
                  className="rounded-2xl border border-hotcore-border bg-white p-6 text-center shadow-card"
                >
                  <Image
                    src={patrocinador.logo}
                    alt={patrocinador.nome}
                    width={120}
                    height={120}
                    className="mx-auto mb-4 rounded-2xl bg-hotcore-light object-contain p-3"
                  />
                  <h3 className="mb-1 font-display text-lg font-black text-hotcore-dark">
                    {patrocinador.nome}
                  </h3>
                  <p className="mb-3 text-sm font-bold text-hotcore-gray">
                    {patrocinador.categoria}
                  </p>
                  <span className="inline-block rounded-full bg-hotcore-yellow/20 px-3 py-1 text-xs font-black text-yellow-800">
                    {patrocinador.posicao}º parceiro
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-hotcore-border bg-white p-10 text-center">
              <h3 className="mb-2 font-display text-xl font-black text-hotcore-dark">
                As primeiras empresas parceiras aparecerão aqui.
              </h3>
              <p className="font-bold text-hotcore-gray">
                Quem se cadastrar e formalizar primeiro poderá ocupar as
                primeiras posições na área pública de patrocinadores, conforme
                as regras do programa.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container">
          <div className="rounded-3xl bg-gradient-to-br from-hotcore-red to-hotcore-redDark p-10 text-center text-white shadow-hotcore md:p-16">
            <h2 className="mb-4 font-display text-3xl font-black md:text-5xl">
              Sua marca pode estar presente desde o início
            </h2>
            <p className="mx-auto mb-8 max-w-3xl text-lg font-bold text-white/90">
              Entre para o Programa de Parcerias Hot Dogueres {anoPrograma} e
              participe de uma grande corrente do bem com visibilidade, impacto
              e reconhecimento.
            </p>

            <Link
              href="/cadastro-parceiro"
              className="inline-block rounded-button bg-white px-8 py-4 text-sm font-black uppercase tracking-wide text-hotcore-red shadow-lg transition hover:bg-hotcore-light"
            >
              Quero cadastrar minha empresa
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-hotcore-dark py-8 text-center text-sm font-bold text-white">
        <div className="container">
          Hot Dogueres &copy; {anoAtual} — Programa de Parcerias Empresariais
        </div>
      </footer>
    </main>
  );
}
