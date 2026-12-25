// src/services/mercadoPagoService.ts

type PreferencePayload = {
  title: string;
  price: number;
};

type MercadoPagoPreferenceResponse = {
  init_point?: string;
  sandbox_init_point?: string;
  error?: string;
};

/**
 * Cria uma preferência de pagamento no Mercado Pago e retorna a URL de checkout.
 * @throws {Error} Se ocorrer um erro na criação da preferência.
 */
export async function createPaymentPreference({ title, price }: PreferencePayload): Promise<string> {
  const response = await fetch("/api/mercado-pago/preference", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, price }),
  });

  const data = (await response.json()) as MercadoPagoPreferenceResponse;

  if (!response.ok || data.error) {
    throw new Error(data.error || "Erro ao criar a preferência de pagamento.");
  }

  const checkoutUrl = data.init_point || data.sandbox_init_point;

  if (!checkoutUrl) {
    throw new Error("URL de checkout não foi retornada pela API.");
  }

  return checkoutUrl;
}
