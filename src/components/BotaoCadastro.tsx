"use client";

import { useRouter } from "next/navigation";

export default function BotaoCadastro() {
  const router = useRouter();

  function irParaCadastro() {
    router.push("/cadastro");
  }

  return (
    <button
      type="button"
      onClick={irParaCadastro}
      aria-label="Ir para a página de cadastro"
      className="inline-flex items-center justify-center rounded-full bg-red-600 px-5 py-3 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-200 active:scale-95"
    >
      Ir para cadastro
    </button>
  );
}
