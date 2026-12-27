// Em: src/components/QuestStatCard.tsx (Refatorado)
import type { ComponentPropsWithoutRef } from "react";

// 1. Tipagem mais robusta e flexível:
// Adicionamos `ComponentPropsWithoutRef<'div'>` para que o componente
// aceite qualquer prop de uma div padrão (id, className, data-testid, etc.).
interface QuestStatCardProps extends ComponentPropsWithoutRef<"div"> {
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
  className, // Capturamos o className para mesclar com as classes do componente
  ...rest // Capturamos o restante das props para aplicar na div principal
}: QuestStatCardProps) {
  // A lógica de variantes permanece simples e eficaz por enquanto.
  const valueColor = theme === "green" ? "text-green-700" : "text-gray-950";
  const ringColor = theme === "green" ? "ring-green-100" : "ring-yellow-100";

  // 2. Melhoria de UX: Skeleton Loading
  // Em vez de "...", usamos placeholders com a animação `animate-pulse` do Tailwind.
  // Isso cria uma experiência de carregamento muito mais agradável.
  if (loading) {
    return (
      <div className={`min-w-0 rounded-3xl bg-white p-4 shadow-md ring-1 ${ringColor} ${className || ''}`} {...rest}>
        <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />
        <div className="mt-2 h-10 w-1/2 animate-pulse rounded bg-gray-300" />
        <div className="mt-2 h-5 w-full animate-pulse rounded bg-gray-200" />
      </div>
    );
  }

  // 3. Estrutura flexível:
  // Aplicamos a `className` recebida e o restante das props (`...rest`) à div principal.
  return (
    <div className={`min-w-0 rounded-3xl bg-white p-4 shadow-md ring-1 ${ringColor} ${className || ''}`} {...rest}>
      <p className="text-xs font-black uppercase tracking-wide text-gray-500">{label}</p>
      <p className={`mt-2 break-words text-4xl font-black leading-none ${valueColor}`}>
        {value}
      </p>
      <p className="mt-2 text-sm font-bold text-gray-600">{subtext}</p>
    </div>
  );
}
