import Link from "next/link";
import type { Metadata } from "next";

const WHATSAPP = "5579981314109";

function linkWhatsapp(texto: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

export const metadata: Metadata = {
  title: "Pagamento pendente - Clube Hot Dogueres",
  description:
    "Seu pagamento no Clube de Membros Hot Dogueres está aguardando confirmação.",
};

export default function ClubeMembrosPendentePage() {
  const mensagemSuporte = linkWhatsapp(
    "Olá! Fiz um pagamento no Clube Hot Dogueres e ele ainda consta como pendente. Poderia me ajudar?"
  );

  return (
    <main className="min-h-screen bg-[#fff7e8] px-4 py-12 text-gray-950">
      <section className="mx-auto max-w-2xl rounded-[2rem] bg-white p-8 text-center shadow-xl">
        <div
          className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-yellow-100"
          aria-hidden="true"
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ca8a04"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <p className="inline-block rounded-full bg-yellow-400 px-5 py-2 text-xs font-black uppercase tracking-wide text-gray-950">
          Pagamento pendente
        </p>

        <h1 className="mt-5 text-3xl font-black text-red-700">
          Seu pagamento está aguardando confirmação
        </h1>

        <p className="mt-4 text-base leading-relaxed text-gray-700">
          Se você escolheu Pix ou boleto, a confirmação pode levar alguns
          minutos. Assim que o Mercado Pago aprovar, você receberá um e-mail
          com todos os detalhes da sua assinatura.
        </p>

        <p className="mt-4 text-sm font-semibold text-gray-600">
          Nenhuma cobrança foi efetuada ainda. Caso o pagamento não seja
          confirmado, você pode tentar novamente.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/clube-de-membros"
            className="inline-flex justify-center rounded-full bg-red-600 px-6 py-3 text-sm font-black text-white shadow-lg transition hover:bg-red-700"
            aria-label="Voltar para a página do Clube de Membros"
          >
            Voltar para o Clube
          </Link>

          <a
            href={mensagemSuporte}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center rounded-full bg-green-600 px-6 py-3 text-sm font-black text-white shadow-lg transition hover:bg-green-700"
            aria-label="Falar com o suporte pelo WhatsApp"
          >
            Falar com suporte
          </a>
        </div>
      </section>
    </main>
  );
}
