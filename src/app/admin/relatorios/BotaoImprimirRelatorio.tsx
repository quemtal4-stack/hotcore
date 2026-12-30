// Em: src/app/admin/relatorios/BotaoImprimirRelatorio.tsx

"use client";

import { Printer } from "lucide-react";

export default function BotaoImprimirRelatorio() {
  function imprimirRelatorio() {
    window.print();
  }

  return (
    <button
      type="button"
      onClick={imprimirRelatorio}
      // Adicionamos a classe 'no-print' aqui!
      className="no-print inline-flex items-center gap-2 rounded-full bg-gray-950 px-5 py-3 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-gray-800"
    >
      <Printer size={16} />
      Imprimir relatório
    </button>
  );
}
