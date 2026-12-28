// Em: src/components/admin/PainelCard.tsx

import { LucideIcon } from "lucide-react";

interface PainelCardProps {
  icone: React.ReactElement<LucideIcon>;
  titulo: string;
  valor: number;
  tema: "blue" | "green" | "emerald" | "yellow" | "gray";
  className?: string;
}

export function PainelCard({
  icone,
  titulo,
  valor,
  tema,
  className,
}: PainelCardProps) {
  const temasCores = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    emerald: "bg-emerald-100 text-emerald-700",
    yellow: "bg-yellow-100 text-yellow-700",
    gray: "bg-gray-200 text-gray-700",
  };

  const temaIcone = {
    blue: "text-blue-600",
    green: "text-green-600",
    emerald: "text-emerald-600",
    yellow: "text-yellow-600",
    gray: "text-gray-600",
  };

  return (
    <div
      className={`rounded-[2rem] p-5 shadow-sm ${temasCores[tema]} ${className || ""}`}
    >
      <div className="flex items-center gap-3">
        <div className={`h-10 w-10 flex-shrink-0 rounded-full flex items-center justify-center ${temaIcone[tema].replace('text-', 'bg-').replace('-600', '-100')} bg-opacity-50`}>
           {icone}
        </div>
        <div>
          <p className={`text-xs font-black uppercase ${temaIcone[tema]}`}>{titulo}</p>
          <p className="text-2xl font-black text-gray-950">{valor}</p>
        </div>
      </div>
    </div>
  );
}
