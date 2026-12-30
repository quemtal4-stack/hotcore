// Em: src/lib/formatters.ts
// Um arquivo central para todas as suas necessidades de formatação.

/**
 * Formata um número como moeda brasileira (BRL).
 * Retorna "—" se o valor não for um número válido.
 * Ex: 1234.56 -> "R$ 1.234,56"
 */
export function formatarMoeda(valor: number | null | undefined): string {
  if (typeof valor !== "number" || !Number.isFinite(valor)) {
    return "—";
  }
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}

/**
 * Formata um número com separador de milhar.
 * Retorna "—" se o valor não for um número válido.
 * Ex: 10000 -> "10.000"
 */
export function formatarNumero(valor: number | null | undefined): string {
  if (typeof valor !== "number" || !Number.isFinite(valor)) {
    return "—";
  }
  return new Intl.NumberFormat("pt-BR").format(valor);
}

/**
 * Formata um número e adiciona "kg" no final.
 * Ex: 500 -> "500 kg"
 */
export function formatarKg(valor: number | null | undefined): string {
  if (typeof valor !== "number" || !Number.isFinite(valor)) {
    return "—";
  }
  return `${formatarNumero(valor)} kg`;
}

/**
 * Retorna o nome do mês em português a partir do número (1-12).
 * Ex: 1 -> "Janeiro"
 */
export function nomeMes(numeroMes: number): string {
  const meses = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];
  if (numeroMes >= 1 && numeroMes <= 12) {
    return meses[numeroMes - 1];
  }
  return "Mês inválido";
}

/**
 * Formata uma data para o padrão "Mês de Ano".
 * Ex: (2024, 1) -> "Janeiro de 2024"
 */
export function formatarMesAno(ano: number, mes: number): string {
  return `${nomeMes(mes)} de ${ano}`;
}

/**
 * Formata uma data (string ou Date) para o padrão brasileiro "dd/mm/aaaa" (completo) ou "dd/mm" (curto).
 * Retorna "—" se a data for inválida.
 * @param data A data a ser formatada.
 * @param formato O formato desejado: 'completo' (padrão) ou 'curto'.
 */
export function formatarData(
  data: string | Date | null | undefined,
  formato: "completo" | "curto" = "completo" // <--- AQUI ESTÁ A MUDANÇA
): string {
  if (!data) return "—";
  try {
    const dateObj = new Date(data);
    if (isNaN(dateObj.getTime())) return String(data);

    // Adiciona o fuso horário para evitar problemas de "um dia antes"
    const options: Intl.DateTimeFormatOptions = {
      timeZone: 'America/Sao_Paulo',
    };

    if (formato === 'curto') {
      options.day = '2-digit';
      options.month = '2-digit';
    } else { // 'completo'
      options.day = '2-digit';
      options.month = '2-digit';
      options.year = 'numeric';
    }

    return dateObj.toLocaleDateString("pt-BR", options);
  } catch {
    return String(data);
  }
}

/**
 * Formata uma data (string ou Date) para o padrão brasileiro com horas e minutos.
 * Retorna "—" se a data for inválida.
 */
export function formatarDataHora(data: string | Date | null | undefined): string {
  if (!data) return "—";
  try {
    const dateObj = new Date(data);
    if (isNaN(dateObj.getTime())) return String(data);

    return dateObj.toLocaleString("pt-BR", {
      day: "2-digit", month: "2-digit", year: "numeric",
      hour: "2-digit", minute: "2-digit",
      timeZone: 'America/Sao_Paulo'
    });
  } catch {
    return String(data);
  }
}

/**
 * Formata uma data para um formato curto de atualização ("dd/mm/aa hh:mm").
 * Retorna "Aguardando..." se a data for inválida.
 */
export function formatarAtualizacao(data: string | Date | null | undefined): string {
  if (!data) return "Aguardando...";
  try {
    const dateObj = new Date(data);
    if (isNaN(dateObj.getTime())) return "inválida";

    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "America/Sao_Paulo",
    }).format(dateObj);
  } catch {
    return "inválida";
  }
}
