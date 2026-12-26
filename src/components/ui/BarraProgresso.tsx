// Em: src/components/ui/BarraProgresso.tsx

type BarraProgressoProps = {
  percentual: number;
  cor?: string;
};

export default function BarraProgresso({
  percentual,
  cor = "bg-blue-600",
}: BarraProgressoProps) {
  // Garante que a largura esteja sempre entre 0 e 100
  const largura = Math.min(Math.max(percentual, 0), 100);

  return (
    <div className="h-5 w-full overflow-hidden rounded-full bg-zinc-200 shadow-inner md:h-6">
      <div
        className={`h-full rounded-full ${cor} transition-all duration-700`}
        style={{ width: `${largura}%` }}
        aria-valuenow={percentual}
        aria-valuemin={0}
        aria-valuemax={100}
        role="progressbar"
      />
    </div>
  );
}
