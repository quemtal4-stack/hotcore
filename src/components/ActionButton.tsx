// src/components/ActionButton.tsx

import { type ReactNode, type ButtonHTMLAttributes } from "react";

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "solid" | "outline";
};

export default function ActionButton({
  children,
  variant = "solid",
  className = "",
  ...props
}: ActionButtonProps) {
  const baseClasses =
    "rounded-full px-7 py-4 text-center text-sm font-black uppercase shadow-lg transition disabled:cursor-not-allowed disabled:opacity-60";

  const variantClasses = {
    solid: "bg-red-600 text-white hover:bg-red-700",
    outline: "border-2 border-red-600 text-red-700 hover:bg-red-50",
  };

  const finalClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  // Este é um <button> simples. Sem truques, sem erros.
  return (
    <button {...props} className={finalClasses}>
      {children}
    </button>
  );
}
