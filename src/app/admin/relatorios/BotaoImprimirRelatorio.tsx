"use client";

export default function BotaoImprimirRelatorio() {
  function imprimirRelatorio() {
    window.print();
  }

  return (
    <button
      type="button"
      onClick={imprimirRelatorio}
      className="rounded-full bg-gray-950 px-5 py-3 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-gray-800"
    >
      Imprimir relatório
    </button>
  );
}
