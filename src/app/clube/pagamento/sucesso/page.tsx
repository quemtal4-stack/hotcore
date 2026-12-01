import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assinatura confirmada - Clube Hot Dogueres",
  description:
    "Sua assinatura no Clube de Membros Hot Dogueres foi confirmada com sucesso.",
};

const WHATSAPP = "5579981314109";

function linkWhatsapp(texto: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

export default function PagamentoSucessoPage() {
  const mensagemSuporte = linkWhatsapp(
    "Olá! Acabei de fazer minha assinatura no Clube Hot Dogueres e gostaria de tirar uma dúvida.",
  );

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #facc15, #fb923c)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "560px",
          background: "#ffffff",
          color: "#18181b",
          borderRadius: "24px",
          padding: "32px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "80px",
            height: "80px",
            margin: "0 auto 20px",
            background: "#dcfce7",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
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
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h1
          style={{
            fontSize: "32px",
            marginBottom: "12px",
            color: "#16a34a",
          }}
        >
          Assinatura confirmada!
        </h1>

        <p
          style={{
            color: "#52525b",
            fontSize: "16px",
            lineHeight: "24px",
            marginBottom: "16px",
          }}
        >
          Obrigado por fazer parte do Clube Hot Dogueres! Sua assinatura foi
          criada com sucesso e as próximas cobranças serão processadas
          automaticamente conforme o plano escolhido.
        </p>

        <p
          style={{
            color: "#71717a",
            fontSize: "14px",
            lineHeight: "22px",
            marginBottom: "24px",
          }}
        >
          Você receberá a confirmação por e-mail. Caso tenha alguma dúvida, fale
          conosco pelo WhatsApp.
        </p>

        <Link
          href="/clube-de-membros"
          aria-label="Voltar para a página do Clube de Membros"
          style={{
            display: "block",
            width: "100%",
            boxSizing: "border-box",
            textAlign: "center",
            borderRadius: "12px",
            background: "#ea580c",
            color: "#ffffff",
            padding: "15px 18px",
            fontSize: "16px",
            fontWeight: 900,
            textDecoration: "none",
            marginBottom: "12px",
          }}
        >
          Voltar para o Clube
        </Link>

        <a
          href={mensagemSuporte}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com o suporte pelo WhatsApp"
          style={{
            display: "block",
            width: "100%",
            boxSizing: "border-box",
            textAlign: "center",
            borderRadius: "12px",
            background: "#f4f4f5",
            color: "#18181b",
            padding: "15px 18px",
            fontSize: "16px",
            fontWeight: 800,
            textDecoration: "none",
          }}
        >
          Falar com suporte
        </a>
      </section>
    </main>
  );
}
