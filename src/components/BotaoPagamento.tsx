"use client";

import { useState } from "react";
import { createPaymentPreference } from "@/services/mercadoPagoService";
import Button from "@/components/Button"; // Usando nosso novo componente unificado!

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
      setLoading(false); // Apenas em caso de erro. O redirecionamento previne isso no sucesso.
    }
    // O 'finally' não é mais necessário aqui, pois o redirecionamento acontece no sucesso.
  }

  return (
    <Button
      type="button"
      onClick={handlePagamento}
      disabled={loading}
      aria-busy={loading}
      variant="solid" // Usando a prop 'variant' do nosso componente Button
      // Classes específicas que não fazem parte do 'Button' padrão podem ser adicionadas aqui
      className="w-full text-lg focus:outline-none focus:ring-4 focus:ring-red-200"
    >
      {loading ? "Gerando pagamento..." : buttonText}
    </Button>
  );
}
