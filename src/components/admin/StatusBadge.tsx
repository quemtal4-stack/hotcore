// Em: src/components/admin/StatusBadge.tsx (Corrigido e Universal)

interface StatusBadgeProps {
  status: string | null;
  className?: string;
}

// Mapeamento de palavras-chave para temas de cores
const statusKeywords = {
  // Cores Positivas (Verde)
  verde: ["pago", "approved", "ativo", "concluído", "selecionado", "entregue"],
  // Cores de Alerta (Amarelo)
  amarelo: ["pendente", "pending", "em_processamento", "in_process", "aguardando", "em-analise", "aguardando_pagamento"],
  // Cores de Erro/Cancelamento (Vermelho)
  vermelho: ["recusado", "rejected", "cancelado", "cancelled", "expirado"],
  // Cores Neutras (Cinza)
  cinza: ["inativo", "reembolsado", "refunded", "chargeback", "desconhecido"],
};

// Mapeamento de temas para classes Tailwind
const statusColors = {
  verde: "bg-green-100 text-green-800",
  amarelo: "bg-yellow-100 text-yellow-800",
  vermelho: "bg-red-100 text-red-800",
  cinza: "bg-gray-200 text-gray-700",
};

// Mapeamento para textos mais amigáveis (labels)
const statusLabels: Record<string, string> = {
  pago: "Pago",
  approved: "Aprovado",
  ativo: "Ativo",
  concluído: "Concluído",
  selecionado: "Selecionado",
  entregue: "Entregue",
  pendente: "Pendente",
  pending: "Pendente",
  em_processamento: "Em processamento",
  in_process: "Em processamento",
  aguardando_pagamento: "Aguardando",
  aguardando: "Aguardando",
  "em-analise": "Em Análise",
  recusado: "Recusado",
  rejected: "Recusado",
  cancelado: "Cancelado",
  cancelled: "Cancelado",
  expirado: "Expirado",
  inativo: "Inativo",
  reembolsado: "Reembolsado",
  refunded: "Reembolsado",
  chargeback: "Chargeback",
  desconhecido: "Desconhecido",
};

/**
 * Encontra o tema de cor com base no status fornecido.
 * @param status A string de status, ex: "approved", "em-analise".
 * @returns A chave do tema de cor ("verde", "amarelo", etc.).
 */
function getStatusTheme(status: string): keyof typeof statusColors {
  const lowerStatus = status.toLowerCase();
  for (const theme in statusKeywords) {
    if (statusKeywords[theme as keyof typeof statusKeywords].includes(lowerStatus)) {
      return theme as keyof typeof statusColors;
    }
  }
  return "cinza"; // Retorna um tema padrão se não encontrar
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const safeStatus = status || "desconhecido";
  const themeKey = getStatusTheme(safeStatus);
  const colorClass = statusColors[themeKey];
  
  // Usa o label correspondente ou formata o status original
  const label = statusLabels[safeStatus.toLowerCase()] || safeStatus.charAt(0).toUpperCase() + safeStatus.slice(1);

  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-black ${colorClass} ${className || ''}`}
    >
      {label}
    </span>
  );
}
