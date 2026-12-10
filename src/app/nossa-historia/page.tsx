import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SetasNavegacao from "@/components/SetasNavegacao";

export const metadata: Metadata = {
  title: "Nossa História | Hot Dogueres",
  description:
    "Conheça a história da Hot Dogueres e o propósito de unir trabalho, família, solidariedade, dignidade, conhecimento e futuro.",
};

const PILARES = [
  {
    titulo: "Alimento e dignidade",
    imagem: "/pilares/cesta-basica.png",
    descricao:
      "A campanha busca contribuir para a compra de alimentos destinados a famílias em situação de vulnerabilidade, acompanhando a meta de 108 toneladas.",
    cor: "border-l-[#D94A3C]",
    numero: "01",
  },
  {
    titulo: "Proteção animal",
    imagem: "/pilares/animais-na-chuva.png",
    descricao:
      "Apoio à compra de ração para cães e gatos em situação de abandono e às pessoas que atuam no cuidado desses animais.",
    cor: "border-l-[#4A8FC9]",
    numero: "02",
  },
  {
    titulo: "Reciclagem e inclusão",
    imagem: "/pilares/catador-de-latinha.png",
    descricao:
      "Valorização de trabalhadores da reciclagem e reconhecimento da dignidade de quem contribui para uma cidade mais sustentável.",
    cor: "border-l-[#E8832F]",
    numero: "03",
  },
  {
    titulo: "Tecnologia para um mundo sustentável",
    imagem: "/pilares/tecnologia-para-um-mundo-sustentavel.png",
    descricao:
      "Tecnologia e criatividade a serviço das pessoas, dos animais e do planeta, aproximando solidariedade e soluções práticas.",
    cor: "border-l-[#8E6BC9]",
    numero: "04",
  },
  {
    titulo: "Meio ambiente e futuro",
    imagem: "/pilares/crianca-plantando-arvore.png",
    descricao:
      "Cuidar do meio ambiente é plantar possibilidades melhores para as próximas gerações.",
    cor: "border-l-[#5EAA68]",
    numero: "05",
  },
  {
    titulo: "Celebração solidária",
    imagem: "/pilares/juntos-transformamos-vidas-no-festival.png",
    descricao:
      "Os eventos conectam cultura, comunidade e solidariedade. Parte da arrecadação contribui para a realização dessa jornada.",
    cor: "border-l-[#F2B705]",
    numero: "06",
    link: {
      href: "/clube-de-membros",
      texto: "Conhecer o Clube de Membros",
    },
  },
];

const PILARES_ERALDO = [
  {
    numero: "01",
    titulo: "Famílias",
    descricao: "Apoio a quem precisa de alimento, atenção e dignidade.",
  },
  {
    numero: "02",
    titulo: "Animais",
    descricao: "Cuidado com vidas que também precisam de proteção.",
  },
  {
    numero: "03",
    titulo: "Reciclagem",
    descricao: "Reconhecimento de quem trabalha com o que muitos descartam.",
  },
  {
    numero: "04",
    titulo: "Meio ambiente",
    descricao: "Cuidado com o planeta e com as próximas gerações.",
  },
];

const LINHA_DO_TEMPO = [
  {
    numero: "01",
    titulo: "O início pelo hot dog",
    descricao:
      "A Hot Dogueres começa com uma ideia simples: trabalhar com dedicação, carinho e vontade de construir algo próprio.",
  },
  {
    numero: "02",
    titulo: "Uma identidade ganha forma",
    descricao:
      "A marca conquista clientes, cria vínculos e começa a construir uma história junto com a comunidade.",
  },
  {
    numero: "03",
    titulo: "Os desafios da caminhada",
    descricao:
      "Como em toda jornada, surgem dificuldades, incertezas e momentos que exigem força para continuar.",
  },
  {
    numero: "04",
    titulo: "A decisão de seguir em frente",
    descricao:
      "A memória, a família, a fé e o propósito ajudam a manter viva a vontade de continuar construindo.",
  },
  {
    numero: "05",
    titulo: "O nascimento de um ecossistema",
    descricao:
      "A marca amplia seus horizontes e aproxima alimentação, livros, eventos, tecnologia e solidariedade.",
  },
];

const MOMENTOS = [
  "Onde tudo começou",
  "Nossa raiz: o hot dog",
  "Clientes que fazem parte da história",
  "Trabalho, fé e propósito",
  "Bastidores da caminhada",
  "Ações que carregam solidariedade",
  "Construindo o futuro da marca",
  "O futuro nos reserva",
];

const VALORES = [
  {
    numero: "01",
    titulo: "Origem",
    descricao:
      "O hot dog é o começo da nossa história e continua sendo a raiz da marca.",
  },
  {
    numero: "02",
    titulo: "Comunidade",
    descricao:
      "A Hot Dogueres cresce junto com clientes, amigos, parceiros e apoiadores.",
  },
  {
    numero: "03",
    titulo: "Solidariedade",
    descricao:
      "A marca busca transformar sua jornada em oportunidades de impacto social.",
  },
  {
    numero: "04",
    titulo: "Conhecimento",
    descricao:
      "Livros, tecnologia, educação e projetos criativos fazem parte do futuro.",
  },
  {
    numero: "05",
    titulo: "Futuro",
    descricao:
      "Cada ação de hoje pode ajudar a construir novas possibilidades para amanhã.",
  },
  {
    numero: "06",
    titulo: "Resistência",
    descricao:
      "A caminhada tem desafios, mas a memória e o propósito ajudam a manter a missão viva.",
  },
];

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
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="inline-flex rounded-full bg-[#FCEBB6] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#7A4B16]">
        {etiqueta}
      </p>

      <h2 className="mt-4 text-3xl font-black leading-tight text-[#2D2A26] md:text-5xl">
        {titulo}
      </h2>

      {descricao && (
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#625B52] md:text-lg">
          {descricao}
        </p>
      )}
    </div>
  );
}

export default function NossaHistoriaPage() {
  return (
    <>
      <SetasNavegacao
        anterior="/"
        proxima="/projeto-revela"
        labelAnterior="Voltar para o início"
        labelProxima="Ir para Projeto Hot Dogueres Revela"
      />

      <main className="min-h-screen overflow-hidden bg-[#FDF5E6] text-[#2D2A26]">
        {/* Abertura */}
        <section className="px-4 pb-14 pt-8 sm:px-6 md:pb-20 md:pt-12">
          <div className="mx-auto max-w-6xl">
            <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_60px_rgba(45,42,38,0.10)] lg:grid-cols-[1fr_0.9fr]">
              <div className="flex flex-col justify-center p-6 sm:p-9 md:p-12">
                <p className="w-fit rounded-full bg-[#FCEBB6] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#7A4B16]">
                  Nossa história
                </p>

                <h1 className="mt-5 text-4xl font-black leading-tight text-[#2D2A26] md:text-6xl">
                  O sabor é só o começo.
                </h1>

                <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#625B52] md:text-xl">
                  A Hot Dogueres nasceu do hot dog, mas carrega uma missão
                  maior: construir uma marca feita de trabalho, família,
                  solidariedade, dignidade, conhecimento e futuro.
                </p>

                <div className="mt-7 rounded-2xl border-l-4 border-[#D94A3C] bg-[#FFF8EC] p-5">
                  <p className="font-bold leading-relaxed text-[#514A42]">
                    O hot dog é a nossa origem. A comunidade, a nossa força. O
                    futuro, uma construção feita em conjunto.
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="#linha-do-tempo"
                    className="rounded-full bg-[#D94A3C] px-6 py-3 text-center text-sm font-black uppercase tracking-wide text-white transition hover:bg-[#B93B31]"
                  >
                    Conheça a caminhada
                  </Link>

                  <Link
                    href="#caminhe-com-a-gente"
                    className="rounded-full border border-[#D9CDB9] bg-white px-6 py-3 text-center text-sm font-black uppercase tracking-wide text-[#514A42] transition hover:bg-[#FFF8EC]"
                  >
                    Faça parte
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[300px] bg-[#FCEBB6] md:min-h-[430px]">
                <Image
                  src="/images/nossa-historia-cartoon.png"
                  alt="Imagem representando a história da Hot Dogueres"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ["106 toneladas", "meta de alimentos até 2027"],
                ["6 frentes", "causas que compõem o ecossistema"],
                ["Uma comunidade", "construída com pessoas e parceiros"],
              ].map(([destaque, texto]) => (
                <div
                  key={destaque}
                  className="rounded-2xl border border-[#E9DDC9] bg-white/80 p-5 text-center"
                >
                  <p className="text-xl font-black text-[#D94A3C]">
                    {destaque}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#625B52]">
                    {texto}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Propósito do ERaldo */}
        <section className="px-4 pb-14 sm:px-6 md:pb-20">
          <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-[#2D2A26] shadow-xl lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-6 text-white sm:p-9 md:p-11">
              <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#FCEBB6]">
                Uma missão em movimento
              </p>

              <h2 className="mt-5 text-3xl font-black leading-tight md:text-4xl">
                O ERaldo ajuda a conectar propósito e participação.
              </h2>

              <p className="mt-5 leading-relaxed text-white/75">
                O projeto foi pensado para acompanhar eventos, organizar
                informações, apoiar campanhas e aproximar o público das ações
                do ecossistema.
              </p>

              <p className="mt-4 leading-relaxed text-white/75">
                Mais do que uma presença nos eventos, o ERaldo representa uma
                memória e uma missão que queremos manter vivas: cuidar de
                pessoas, animais e do ambiente.
              </p>
            </div>

            <div className="grid gap-3 bg-[#F7ECD8] p-5 sm:grid-cols-2 sm:p-7">
              {PILARES_ERALDO.map((pilar) => (
                <article
                  key={pilar.numero}
                  className="rounded-2xl border border-[#E9DDC9] bg-white p-5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FCEBB6] text-sm font-black text-[#7A4B16]">
                    {pilar.numero}
                  </span>
                  <h3 className="mt-4 text-xl font-black">{pilar.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#625B52]">
                    {pilar.descricao}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Causas */}
        <section className="px-4 pb-14 sm:px-6 md:pb-20">
          <div className="mx-auto max-w-6xl">
            <TituloSecao
              etiqueta="O que queremos construir"
              titulo="Seis frentes, um propósito comum."
              descricao="A Hot Dogueres reúne iniciativas diferentes, conectadas pela vontade de contribuir com a comunidade e construir um futuro mais solidário."
            />

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {PILARES.map((pilar) => (
                <article
                  key={pilar.numero}
                  className={`overflow-hidden rounded-[1.5rem] border border-[#E9DDC9] border-l-4 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${pilar.cor}`}
                >
                  <div className="grid min-h-[190px] sm:grid-cols-[150px_1fr]">
                    <div className="relative min-h-[180px] bg-[#F7ECD8]">
                      <Image
                        src={pilar.imagem}
                        alt={pilar.titulo}
                        fill
                        sizes="(max-width: 640px) 100vw, 150px"
                        className="object-contain p-3"
                      />
                    </div>

                    <div className="flex flex-col justify-center p-5">
                      <p className="text-xs font-black uppercase tracking-wider text-[#A69A88]">
                        Frente {pilar.numero}
                      </p>

                      <h3 className="mt-2 text-xl font-black leading-tight">
                        {pilar.titulo}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#625B52]">
                        {pilar.descricao}
                      </p>

                      {pilar.link && (
                        <Link
                          href={pilar.link.href}
                          className="mt-4 w-fit rounded-full bg-[#FCEBB6] px-4 py-2 text-xs font-black uppercase tracking-wide text-[#514A42] transition hover:bg-[#F2B705]"
                        >
                          {pilar.link.texto}
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Linha do tempo */}
        <section
          id="linha-do-tempo"
          className="bg-[#F7ECD8] px-4 py-14 sm:px-6 md:py-20"
        >
          <div className="mx-auto max-w-5xl">
            <TituloSecao
              etiqueta="Linha do tempo"
              titulo="Uma caminhada que virou missão."
              descricao="A Hot Dogueres não nasceu pronta. Está sendo construída passo a passo, com trabalho, memória, coragem e propósito."
            />

            <div className="relative space-y-4">
              <div className="absolute bottom-8 left-6 top-8 hidden w-px bg-[#D8C9B1] sm:block" />

              {LINHA_DO_TEMPO.map((marco) => (
                <article
                  key={marco.numero}
                  className="relative grid gap-4 rounded-2xl border border-[#E9DDC9] bg-white p-5 shadow-sm sm:grid-cols-[64px_1fr] sm:items-center sm:p-6"
                >
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#D94A3C] text-sm font-black text-white">
                    {marco.numero}
                  </div>

                  <div>
                    <h3 className="text-xl font-black">{marco.titulo}</h3>
                    <p className="mt-2 leading-relaxed text-[#625B52]">
                      {marco.descricao}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Momentos da jornada */}
        <section
          id="momentos-jornada"
          className="px-4 py-14 sm:px-6 md:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <TituloSecao
              etiqueta="Momentos da nossa jornada"
              titulo="Uma história feita de pessoas e lembranças."
              descricao="Este espaço reúne registros da marca, do trabalho, da comunidade e das ações que fazem parte dessa caminhada."
            />

            <div className="mx-auto mb-8 max-w-5xl overflow-hidden rounded-[1.5rem] border border-[#E9DDC9] bg-white p-2 shadow-lg">
              <a
                href="#painel-ampliado"
                aria-label="Ampliar o painel da Hot Dogueres"
                className="relative block h-[280px] overflow-hidden rounded-[1.1rem] bg-[#F7ECD8] sm:h-[420px]"
              >
                <Image
                  src="/images/painel-hot-dogueres.png"
                  alt="Painel com registros da Hot Dogueres"
                  fill
                  priority
                  sizes="100vw"
                  className="object-contain p-3"
                />
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-[#2D2A26]/85 px-4 py-2 text-xs font-bold text-white">
                  Clique para ampliar
                </span>
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {MOMENTOS.map((momento, index) => (
                <article
                  key={momento}
                  className="rounded-2xl border border-[#E9DDC9] bg-white p-5 shadow-sm"
                >
                  <p className="text-xs font-black uppercase tracking-wider text-[#D94A3C]">
                    Registro {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-black">{momento}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#83796C]">
                    Espaço reservado para fotos, vídeos e lembranças dessa
                    etapa.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Imagem ampliada */}
        <div
          id="painel-ampliado"
          className="fixed inset-0 z-50 hidden items-center justify-center bg-black/90 p-3 target:flex sm:p-6"
        >
          <a
            href="#momentos-jornada"
            className="absolute inset-0"
            aria-label="Fechar imagem ampliada"
          />

          <div className="relative z-10 h-[90vh] w-full max-w-7xl rounded-2xl bg-[#171717] p-3">
            <a
              href="#momentos-jornada"
              className="absolute right-5 top-5 z-20 rounded-full bg-[#D94A3C] px-4 py-2 text-sm font-black text-white"
            >
              Fechar
            </a>

            <div className="relative h-full w-full">
              <Image
                src="/images/painel-hot-dogueres.png"
                alt="Painel da Hot Dogueres ampliado"
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* História pessoal */}
        <section className="bg-white px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 text-center">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#D94A3C]">
                A jornada da Hot Dogueres
              </p>

              <h2 className="mt-3 text-3xl font-black leading-tight text-[#2D2A26] md:text-5xl">
                Uma história feita com verdade, trabalho e propósito.
              </h2>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-[#514A42] md:text-lg">
              <p>
                A Hot Dogueres nasceu de um sonho simples, mas com uma visão grande.
                Desde o começo, ela nunca foi apenas sobre vender hot dog. Sempre foi
                sobre construir algo com verdade, trabalho e propósito.
              </p>

              <blockquote className="rounded-2xl border-l-4 border-[#D94A3C] bg-[#FFF8EC] p-6 text-lg font-black leading-relaxed text-[#2D2A26] md:p-8 md:text-2xl">
                “A Hot Dogueres nasceu para ser grande, não em estrutura física, mas
                em solidariedade, dignidade e conhecimento. Faço o que amo, e essas
                doações são só mais uma forma de agradecer.”
              </blockquote>

              <p>
                Essa frase resume muito do que a marca representa. A Hot Dogueres
                nasceu do alimento, mas também da vontade de servir, compartilhar,
                aprender e devolver às pessoas um pouco do que a vida nos permite
                construir.
              </p>

              <p>
                Ao longo dessa caminhada, existiram momentos muito bons, mas também
                momentos difíceis. Houve dias de alegria, crescimento e esperança, e
                dias de incerteza, poucas vendas e escolhas difíceis para conseguir
                continuar.
              </p>

              <p>
                Uma das maiores dores dessa jornada foi o falecimento do meu pai, em
                fevereiro deste ano. Ele sempre esteve comigo, me ajudou, acreditou no
                meu trabalho e tinha muito orgulho da Hot Dogueres. Construímos parte
                dessa história juntos.
              </p>

              <p>
                Em alguns momentos, pensei em fechar, parar e desistir. Mas pensei
                nele, em tudo que construímos juntos e em tudo que ele acreditava. Então
                entendi que desistir não seria o que ele iria querer.
              </p>

              <p className="text-2xl font-black text-[#D94A3C]">Por isso, continuei.</p>

              <p>
                A Hot Dogueres segue de pé não porque o caminho foi fácil, mas porque
                existe amor, memória, propósito e vontade sincera de transformar essa
                marca em algo maior do que um ponto de venda.
              </p>

              <p>
                O hot dog continua sendo nossa raiz. Mas a Hot Dogueres também é uma
                história de resistência, família, solidariedade, dignidade,
                conhecimento e futuro.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
