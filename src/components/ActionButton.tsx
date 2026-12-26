// Em: src/components/ActionButton.tsx (VERSÃO CORRIGIDA)

"use client";

import { ComponentProps } from "react";
import { FaSpinner } from "react-icons/fa"; // Usaremos um ícone de carregamento

// Definimos as propriedades que nosso botão aceita
interface ActionButtonProps extends ComponentProps<"button"> {
  children: React.ReactNode;
  loading?: boolean;
}

export default function ActionButton({
  children,
  className,
  loading = false, // Valor padrão é `false`
  ...props
}: ActionButtonProps) {
  const defaultClassName =
    "flex items-center justify-center rounded-full bg-[#47764C] px-6 py-3.5 text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#365D3A] disabled:cursor-not-allowed disabled:bg-gray-400 disabled:hover:translate-y-0";

  return (
    <button
      className={`${defaultClassName} ${className}`}
      disabled={loading} // O botão fica desabilitado enquanto `loading` for true
      {...props}
    >
      {loading ? (
        <FaSpinner className="animate-spin" /> // Se estiver carregando, mostra o spinner
      ) : (
        children // Senão, mostra o texto normal
      )}
    </button>
  );
}
