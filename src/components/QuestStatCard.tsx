// Em: src/components/QuestStatCard.tsx
interface QuestStatCardProps {
  label: string;
  value: string;
  subtext: string;
  theme?: "default" | "green";
  loading: boolean;
}

export function QuestStatCard({
  label,
  value,
  subtext,
  theme = "default",
  loading,
}: QuestStatCardProps) {
  const valueColor = theme === "green" ? "text-green-700" : "text-gray-950";
  const ringColor = theme === "green" ? "ring-green-100" : "ring-yellow-100";

  return (
    <div className={`min-w-0 rounded-3xl bg-white p-4 shadow-md ring-1 ${ringColor}`}>
      <p className="text-xs font-black uppercase tracking-wide text-gray-500">{label}</p>
      <p className={`mt-2 break-words text-4xl font-black leading-none ${valueColor}`}>
        {loading ? "..." : value}
      </p>
      <p className="mt-2 text-sm font-bold text-gray-600">{subtext}</p>
    </div>
  );
}
