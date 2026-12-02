import Link from "next/link";

type SetasNavegacaoProps = {
  anterior?: string;
  proxima?: string;
  labelAnterior?: string;
  labelProxima?: string;
};

export default function SetasNavegacao({
  anterior,
  proxima,
  labelAnterior = "Voltar para a página anterior",
  labelProxima = "Ir para a próxima página",
}: SetasNavegacaoProps) {
  if (!anterior && !proxima) {
    return null;
  }

  return (
    <nav
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full bg-white/95 px-4 py-3 shadow-2xl ring-1 ring-red-100 backdrop-blur print:hidden"
      aria-label="Navegação entre páginas"
    >
      {anterior && (
        <Link
          href={anterior}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-xl font-black text-white shadow-md transition hover:scale-110 hover:bg-red-700"
          aria-label={labelAnterior}
          title={labelAnterior}
          prefetch={false}
        >
          ←
        </Link>
      )}

      {proxima && (
        <Link
          href={proxima}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-xl font-black text-white shadow-md transition hover:scale-110 hover:bg-red-700"
          aria-label={labelProxima}
          title={labelProxima}
          prefetch={false}
        >
          →
        </Link>
      )}
    </nav>
  );
}
