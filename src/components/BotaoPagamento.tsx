"use client";

import { useState } from "react";

type BotaoPagamentoProps = {
  title?: string;
  price?: number;
  buttonText?: string;
};

type MercadoPagoPreferenceResponse = {
  init_point?: string;
  sandbox_init_point?: string;
  error?: string;
};

export default function BotaoPagamento({
  title = "Ingresso",
  price = 10,
  buttonText = "Comprar ingresso",
}: BotaoPagamentoProps) {
  const [loading, setLoading] = useState(false);

  async function handlePagamento() {
    if (loading) {
      return;
    }

    if (!title.trim()) {
      alert("Produto inválido. Tente novamente.");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      alert("Valor inválido. Tente novamente.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/mercado-pago/preference", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          price,
        }),
      });

      const data = (await response.json()) as MercadoPagoPreferenceResponse;

      if (!response.ok) {
        throw new Error(data.error || "Erro ao criar pagamento.");
      }

      const checkoutUrl = data.init_point || data.sandbox_init_point;

      if (!checkoutUrl) {
        throw new Error("Link de pagamento não encontrado.");
      }

      window.location.href = checkoutUrl;
    } catch (error) {
      console.error("Erro no pagamento:", error);
      alert("Não foi possível iniciar o pagamento. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handlePagamento}
      disabled={loading}
      aria-busy={loading}
      className="w-full rounded-full bg-red-600 px-6 py-4 text-lg font-black text-white shadow-lg transition hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-200 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? "Gerando pagamento..." : buttonText}
    </button>
  );
}
