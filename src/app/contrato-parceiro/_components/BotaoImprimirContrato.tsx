"use client";

export function BotaoImprimirContrato() {
  function imprimirContrato() {
    window.print();
  }

  return (
    <button
      type="button"
      onClick={imprimirContrato}
      className="rounded-xl bg-slate-950 px-6 py-4 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-slate-800 print:hidden"
    >
      Imprimir contrato
    </button>
  );
}
