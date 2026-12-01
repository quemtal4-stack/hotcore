import Link from "next/link";
import type { Metadata } from "next";

const WHATSAPP = "5579981314109";

function linkWhatsapp(texto: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

export const metadata: Metadata = {
  title: "Assinatura confirmada - Clube Hot Dogueres",
  description:
    "Sua assinatura no Clube de Membros Hot Dogueres foi confirmada com sucesso.",
};

export default function ClubeMembrosSucessoPage() {
  const mensagemSuporte = linkWhatsapp(
    "Olá! Completei minha assinatura no Clube Hot Dogueres e gostaria de tirar uma dúvida."
  );

  return (
    <main className="min-h-screen bg-[#fff7e8] px-4 py-12 text-gray-950">
      <section className="mx-auto max-w-2xl rounded-[2rem] bg-white p-8 text-center shadow-xl">
        <div
          className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100"
          aria-hidden="true"
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#16a34a"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="8 12 11 15 16 9" />
          </svg>
        </div>

        <p className="inline-block rounded-full bg-green-600 px-5 py-2 text-xs font-black uppercase tracking-wide text-white">
          Pagamento confirmado
        </p>

        <h1 className="mt-5 text-3xl font-black text-red-700">
          Bem-vindo ao Clube Hot Dogueres!
        </h1>

        <p className="mt-4 text-base leading-relaxed text-gray-700">
          Sua assinatura foi registrada com sucesso. Você receberá um e-mail
          com todos os detalhes e instruções para aproveitar seus benefícios.
        </p>

        <p className="mt-4 text-sm font-semibold text-gray-600">
          Fique de olho na sua caixa de entrada e no spam. Qualquer dúvida,
          nosso suporte está à disposição.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/clube-de-membros"
            className="inline-flex justify-center rounded-full bg-red-600 px-6 py-3 text-sm font-black text-white shadow-lg transition hover:bg-red-700"
            aria-label="Ir para a página do Clube de Membros"
          >
            Acessar o Clube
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
