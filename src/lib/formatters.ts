// src/lib/formatters.ts

// --- FUNÇÕES EXISTENTES ---

export function formatarMoeda(valor: number | null | undefined): string { // <-- A MUDANÇA É AQUI
  const numero = Number(valor); // Number(null) é convertido para 0, o que é seguro.

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number.isFinite(numero) ? numero : 0);
}

export function formatarNumero(valor: number | null | undefined): string { // <-- A MUDANÇA É AQUI
  const numero = Number(valor); // Number(null) é convertido para 0, o que é seguro.

  return new Intl.NumberFormat("pt-BR").format(
    Number.isFinite(numero) ? numero : 0,
  );
}

export function formatarData(data: string | Date | null | undefined): string {
  // 1. Guarda de proteção: Se a data for nula ou indefinida, retorna um placeholder.
  if (!data) {
    return "—"; // Ou "N/A", ou "", o que fizer mais sentido na sua UI.
  }

  const dataFinal = new Date(data);

  if (Number.isNaN(dataFinal.getTime())) {
    // 2. Retorna a string original se não conseguir converter, ou o placeholder.
    return typeof data === 'string' ? data : "—";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(dataFinal);
}

export function formatarDataHora(data: string | Date | null | undefined): string {
  // 1. Guarda de proteção: Se a data for nula ou indefinida, retorna um placeholder.
  if (!data) {
    return "—"; // Ou "N/A", ou "", o que fizer mais sentido na sua UI.
  }

  const dataFinal = new Date(data);

  if (Number.isNaN(dataFinal.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(dataFinal);
}
export function formatarPercentual(valor: number): string {
  // Uma pequena melhoria para evitar "NaN%" se o valor for inválido
  if (!Number.isFinite(valor)) {
    return "0,00%";
  }
  return `${valor.toFixed(2).replace(".", ",")}%`;
}

// --- NOVAS FUNÇÕES PARA O FORMULÁRIO ---

export function limparNumero(valor: string): string {
  return valor.replace(/\D/g, "");
}

export function formatarTelefone(valor: string): string {
  const limpo = limparNumero(valor).slice(0, 11);

  if (limpo.length <= 10) {
    return limpo
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }

  return limpo
    .replace(/^(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

export function validarEmail(email: string): boolean {
  // Regex padrão e robusto para validação de email
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/.test(email);
}
// Em: src/lib/formatters.ts

// ... (as funções formatarNumero e formatarMoeda já existentes)

export function converterParaNumero(valor: unknown): number {
  if (typeof valor === 'number' && Number.isFinite(valor)) {
    return valor;
  }
  if (typeof valor === 'string') {
    const textoLimpo = valor.replace('R$', '').replace(/\s/g, '').trim();
    const textoNormalizado = textoLimpo.includes(',')
      ? textoLimpo.replace(/\./g, '').replace(',', '.')
      : textoLimpo;
    const numero = Number(textoNormalizado);
    return Number.isFinite(numero) ? numero : 0;
  }
  return 0;
}

export function obterPrimeiroNumeroValido(...valores: unknown[]): number {
  for (const valor of valores) {
    const numero = converterParaNumero(valor);
    if (numero > 0) {
      return numero;
    }
  }
  return 0;
}
