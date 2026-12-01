import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pagamento não concluído - Clube Hot Dogueres",
  description:
    "Ocorreu um problema ao processar seu pagamento no Clube de Membros Hot Dogueres. Tente novamente ou fale com o suporte.",
};

const WHATSAPP = "5579981314109";

function linkWhatsapp(texto: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

export default function ClubeMembrosErroPage() {
  const mensagemSuporte = linkWhatsapp(
    "Olá! Tive um problema ao fazer minha assinatura no Clube Hot Dogueres e gostaria de ajuda.",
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
        <span
          style={{
            display: "inline-block",
            background: "#dc2626",
            color: "#ffffff",
            borderRadius: "999px",
            padding: "8px 16px",
            fontSize: "12px",
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "1px",
            marginBottom: "18px",
          }}
        >
          Pagamento não concluído
        </span>

        <div
          style={{
            width: "72px",
            height: "72px",
            margin: "0 auto 18px",
            background: "#fee2e2",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          aria-hidden="true"
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#dc2626"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </div>

        <h1
          style={{
            fontSize: "28px",
            margin: "0 0 12px",
            color: "#111827",
          }}
        >
          Não conseguimos confirmar seu pagamento
        </h1>

        <p
          style={{
            color: "#52525b",
            fontSize: "16px",
            lineHeight: "24px",
            marginBottom: "12px",
          }}
        >
          O pagamento não foi finalizado ou ocorreu algum problema na tentativa
          pelo Mercado Pago. Nenhuma cobrança foi efetuada.
        </p>

        <p
          style={{
            color: "#71717a",
            fontSize: "14px",
            lineHeight: "22px",
            marginBottom: "24px",
          }}
        >
          Você pode escolher o plano novamente e tentar outra vez. Se o problema
          persistir, fale com nosso suporte.
        </p>

        <Link
          href="/clube-de-membros#planos"
          aria-label="Escolher um plano e tentar o pagamento novamente"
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
          Tentar novamente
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
            marginBottom: "12px",
          }}
        >
          Falar com suporte
        </a>

        <Link
          href="/clube-de-membros"
          aria-label="Voltar para a página do Clube de Membros"
          style={{
            display: "block",
            textAlign: "center",
            color: "#ea580c",
            fontSize: "14px",
            fontWeight: 800,
            textDecoration: "none",
          }}
        >
          ← Voltar para o Clube
        </Link>
      </section>
    </main>
  );
}
