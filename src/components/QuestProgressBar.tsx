// Em: src/components/QuestProgressBar.tsx
import * as React from "react"; // 1. Importa React para usar HTMLAttributes

// --- Props Refatoradas ---
// 2. Simplificamos as props para desacoplar o componente da lógica de formatação.
//    Agora ele é mais flexível e reutilizável.
interface QuestProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  percentage: number;
  barColor: string; // ex: "bg-yellow-400"
  valueLabel: string; // ex: "1.234 de 10.000 ingressos" ou "850 kg de 1.000 kg"
  loading?: boolean;
}

export function QuestProgressBar({
  label,
  percentage,
  barColor,
  valueLabel,
  loading,
  ...props // 3. Aceita e aplica quaisquer outras props de uma div (como id, data-testid, etc.)
}: QuestProgressBarProps) {
  
  // 4. Adicionamos um Skeleton Loader para uma experiência de carregamento suave.
  if (loading) {
    return <QuestProgressBar.Skeleton {...props} />;
  }

  // 5. Garante que o valor exibido e o tamanho da barra fiquem entre 0 e 100.
  const clampedPercentage = Math.max(0, Math.min(percentage, 100));
  const displayPercentage = clampedPercentage.toFixed(2).replace(".", ",");

  return (
    <div {...props}> {/* Aplicando as props extras aqui */}
      <div className="mb-2 flex items-center justify-between gap-3 text-xs font-black uppercase tracking-wide text-gray-600">
        <span>{label}</span>
        <span>{displayPercentage}%</span>
      </div>
      <div className="h-4 overflow-hidden rounded-full bg-gray-100">
        <div
          className={`h-full rounded-full ${barColor} transition-all duration-700`}
          style={{ width: `${clampedPercentage}%` }} // Usa o valor "clampado"
        />
      </div>
      {/* 6. A prop 'valueLabel' nos dá total controle sobre o texto, removendo "ingressos" fixo. */}
      <p className="mt-1 text-xs font-bold text-gray-500">
        {valueLabel}
      </p>
    </div>
  );
}

// --- Skeleton Component ---
// 7. O componente Skeleton fornece um feedback visual claro e profissional durante o carregamento.
QuestProgressBar.Skeleton = function QuestProgressBarSkeleton(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...props}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="h-3 w-2/5 animate-pulse rounded-md bg-gray-200" />
        <div className="h-3 w-1/5 animate-pulse rounded-md bg-gray-200" />
      </div>
      <div className="h-4 w-full animate-pulse rounded-full bg-gray-200" />
      <div className="mt-1 h-3 w-1/2 animate-pulse rounded-md bg-gray-200" />
    </div>
  );
}
