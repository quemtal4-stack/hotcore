// Em: src/components/admin/PainelCard.tsx (Corrigido e Robustecido)

import { LucideIcon } from "lucide-react";

interface PainelCardProps {
  icone: React.ReactElement<LucideIcon>;
  titulo: string;
  // FIX 3: Permitir string para valores flexíveis como "8+" ou "Teste"
  valor: number | string;
  tema?: "blue" | "green" | "emerald" | "yellow" | "gray" | "red";
  className?: string;
}

export function PainelCard({
  icone,
  titulo,
  valor,
  // FIX 1: Definir "gray" como tema padrão para evitar erros de 'undefined'
  tema = "gray",
  className,
}: PainelCardProps) {
  
  const temasCores = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    emerald: "bg-emerald-100 text-emerald-700",
    yellow: "bg-yellow-100 text-yellow-700",
    gray: "bg-gray-200 text-gray-700",
    red: "bg-red-100 text-red-700",
  };

  const temaIcone = {
    blue: "text-blue-600",
    green: "text-green-600",
    emerald: "text-emerald-600",
    yellow: "text-yellow-600",
    gray: "text-gray-600",
    // FIX 2: Adicionar a cor "red" que estava faltando
    red: "text-red-600", 
  };
  
  // Com o tema padrão definido, esta linha agora é 100% segura
  const corIcone = temaIcone[tema];

  return (
    <div
      // E esta também é 100% segura
      className={`rounded-[2rem] p-5 shadow-sm ${temasCores[tema]} ${className || ""}`}
    >
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-opacity-50 ${corIcone.replace('text-', 'bg-').replace('-600', '-100')}`}>
           {icone}
        </div>
        <div>
          <p className={`text-xs font-black uppercase ${corIcone}`}>{titulo}</p>
          <p className="text-2xl font-black text-gray-950">{valor}</p>
        </div>
      </div>
    </div>
  );
}
