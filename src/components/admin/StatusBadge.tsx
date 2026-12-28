// Em: src/components/admin/StatusBadge.tsx

export function StatusBadge({ status }: { status: string }) {
  const cores: Record<string, string> = {
    ativo: "bg-blue-100 text-blue-700",
    selecionado: "bg-green-100 text-green-700",
    "em-analise": "bg-yellow-100 text-yellow-700",
    inativo: "bg-gray-200 text-gray-600",
  };

  const labels: Record<string, string> = {
    ativo: "Ativo",
    selecionado: "Selecionado",
    "em-analise": "Em análise",
    inativo: "Inativo",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-black ${
        cores[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {labels[status] || status}
    </span>
  );
}
