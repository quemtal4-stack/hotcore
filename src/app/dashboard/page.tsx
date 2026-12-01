import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Área do comprador - Hot Dogueres",
  description:
    "Acompanhe seus ingressos, personalize seu 6º ingresso especial e visualize o status dos seus pagamentos na Hot Dogueres.",
};

const cards = [
  {
    titulo: "Ingressos",
    descricao: "Visualize os ingressos comprados e seus códigos oficiais.",
    href: "/dashboard/ingressos",
    corFundo: "bg-red-50",
    corTexto: "text-red-600",
    emoji: "🎟️",
    disponivel: false,
  },
  {
    titulo: "6º Especial",
    descricao:
      "Personalize o ingresso Eternizados 250 Metros quando disponível.",
    href: "/dashboard/sexto-ingresso",
    corFundo: "bg-yellow-50",
    corTexto: "text-yellow-700",
    emoji: "⭐",
    disponivel: false,
  },
  {
    titulo: "Pagamento",
    descricao: "Acompanhe o status da sua compra e histórico de pagamentos.",
    href: "/dashboard/pagamentos",
    corFundo: "bg-blue-50",
    corTexto: "text-blue-700",
    emoji: "💳",
    disponivel: false,
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#fff7e8] px-4 py-10 text-gray-950">
      <section className="mx-auto max-w-5xl rounded-[2.5rem] bg-white p-8 shadow-xl md:p-10">
        <p className="text-sm font-black uppercase tracking-wide text-red-600">
          Área do comprador
        </p>

        <h1 className="mt-3 text-4xl font-black leading-tight md:text-5xl">
          Bem-vindo ao seu painel solidário
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-gray-700">
          Acompanhe seus ingressos colecionáveis, personalize o 6º ingresso e
          visualize o status dos seus pagamentos no Hot Dogueres Solidário.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {cards.map((card) => {
            const conteudo = (
              <>
                <p className="text-2xl">{card.emoji}</p>

                <p className={`mt-2 text-2xl font-black ${card.corTexto}`}>
                  {card.titulo}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {card.descricao}
                </p>

                {!card.disponivel && (
                  <span className="mt-3 inline-block rounded-full bg-gray-200 px-3 py-1 text-xs font-black uppercase tracking-wide text-gray-600">
                    Em breve
                  </span>
                )}
              </>
            );

            return card.disponivel ? (
              <Link
                key={card.titulo}
                href={card.href}
                className={`rounded-3xl ${card.corFundo} p-5 transition hover:scale-[1.02] hover:shadow-lg`}
              >
                {conteudo}
              </Link>
            ) : (
              <div
                key={card.titulo}
                className={`rounded-3xl ${card.corFundo} p-5 opacity-75`}
              >
                {conteudo}
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-yellow-400 bg-yellow-50 p-5">
          <p className="text-sm font-black uppercase tracking-wide text-yellow-800">
            Aviso importante
          </p>

          <p className="mt-2 text-sm leading-relaxed text-yellow-900">
            A área do comprador ainda está em construção. Em breve será
            possível visualizar ingressos, personalizar o 6º ingresso e
            acompanhar pagamentos diretamente por aqui.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-gray-900 px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white transition hover:bg-gray-800"
          >
            Voltar para a página inicial
          </Link>

          <Link
            href="/login"
            className="rounded-full bg-red-600 px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white transition hover:bg-red-700"
          >
            Ir para login
          </Link>
        </div>
      </section>
    </main>
  );
}
