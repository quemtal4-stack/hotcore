// src/components/BotaoPagamento.tsx

"use client";

import { useState } from "react";
import { createPaymentPreference } from "@/services/mercadoPagoService";
import ActionButton from "@/components/ActionButton"; // <-- MUDANÇA AQUI

type BotaoPagamentoProps = {
  title?: string;
  price?: number;
  buttonText?: string;
};

export default function BotaoPagamento({
  title = "Ingresso",
  price = 10,
  buttonText = "Comprar ingresso",
}: BotaoPagamentoProps) {
  const [loading, setLoading] = useState(false);

  async function handlePagamento() {
    if (loading) return;

    if (!title.trim() || !Number.isFinite(price) || price <= 0) {
      alert("Produto ou valor inválido. Tente novamente.");
      return;
    }

    setLoading(true);
    try {
      const checkoutUrl = await createPaymentPreference({ title, price });
      window.location.href = checkoutUrl;
    } catch (error) {
      console.error("Erro no pagamento:", error);
      alert(error instanceof Error ? error.message : "Não foi possível iniciar o pagamento.");
      setLoading(false);
    }
  }

  // A única mudança restante é usar o <ActionButton>
  return (
    <ActionButton
      type="button"
      onClick={handlePagamento}
      disabled={loading}
      aria-busy={loading}
      variant="solid"
      className="w-full text-lg focus:outline-none focus:ring-4 focus:ring-red-200"
    >
      {loading ? "Gerando pagamento..." : buttonText}
    </ActionButton>
  );
}
