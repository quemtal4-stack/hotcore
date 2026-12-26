// Em: src/components/QuestProgressBar.tsx
interface QuestProgressBarProps {
  label: string;
  percentage: number;
  barColor: string; // ex: "bg-yellow-400"
  currentValue: number;
  targetValue: number;
  formatValue: (value: number) => string;
}

export function QuestProgressBar({
  label,
  percentage,
  barColor,
  currentValue,
  targetValue,
  formatValue,
}: QuestProgressBarProps) {
  const displayPercentage = percentage.toFixed(2).replace(".", ",");

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3 text-xs font-black uppercase tracking-wide text-gray-600">
        <span>{label}</span>
        <span>{displayPercentage}%</span>
      </div>
      <div className="h-4 overflow-hidden rounded-full bg-gray-100">
        <div
          className={`h-full rounded-full ${barColor} transition-all duration-700`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="mt-1 text-xs font-bold text-gray-500">
        {formatValue(currentValue)} de {formatValue(targetValue)} ingressos
      </p>
    </div>
  );
}
