// Em: src/lib/frete-helpers.ts
import { z } from "zod";

const FRETE_LOCAL_SERGIPE = 20;

// Função de formatação interna, não precisa ser exportada.
function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// 1. Schema de validação com Zod:
//    - Garante que 'cep' seja uma string.
//    - .transform() limpa caracteres não numéricos.
//    - .pipe() valida se o resultado da transformação tem 8 dígitos.
export const FretePostSchema = z.object({
  cep: z
    .string() // <-- CORREÇÃO: Removido o parâmetro inválido.
    .transform((val) => val.replace(/\D/g, ""))
    .pipe(
      z.string().length(8, "CEP inválido. Deve conter exatamente 8 dígitos."),
    ),
});


// Extrai o tipo dos dados já validados pelo Zod.
type FreteData = z.infer<typeof FretePostSchema>;

// 2. O "Cérebro": A função com a lógica de negócio pura.
//    Recebe os dados já limpos e validados.
export function calcularFrete(data: FreteData) {
  const { cep } = data;

  // Lógica de negócio para CEPs de Sergipe (iniciados com '49').
  if (cep.startsWith("49")) {
    return {
      titulo: "Entrega local / Sergipe",
      valorTexto: formatarMoeda(FRETE_LOCAL_SERGIPE),
      valorNumero: FRETE_LOCAL_SERGIPE,
      prazo: "até 5 dias úteis após a produção",
      podePagarOnline: true,
    };
  }

  // Resposta padrão para outros CEPs.
  return {
    titulo: "Envio pelos Correios",
    valorTexto: "A calcular",
    valorNumero: null,
    prazo: "prazo conforme Correios",
    podePagarOnline: false,
    mensagem:
      "Para entregas fora de Sergipe, o frete precisa ser confirmado pelo WhatsApp.",
  };
}
