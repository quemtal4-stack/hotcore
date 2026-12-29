// Em: src/app/admin/lives/LiveCard.tsx
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatarData } from "@/lib/formatters"; // Assumindo que você tem essa função
import type { Live } from "./page"; // Importaremos o tipo da página principal
import { Calendar, Youtube } from "lucide-react";
import Link from "next/link";

interface LiveCardProps {
  live: Live;
}

export function LiveCard({ live }: LiveCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-purple-200 bg-purple-50 p-5 shadow-md">
      <div>
        <div className="flex items-start justify-between">
            <h3 className="text-lg font-black text-purple-900">{live.titulo}</h3>
            <StatusBadge status={live.status.toLowerCase()} />
        </div>
        
        {live.descricao && (
            <p className="mt-2 text-sm text-purple-800">{live.descricao}</p>
        )}

        <div className="mt-4 flex items-center gap-2 text-sm font-bold text-purple-700">
          <Calendar size={16} />
          <span>{live.data_hora ? formatarData(live.data_hora) : "A definir"}</span>
        </div>
      </div>

      <div className="mt-4">
        {live.youtube_url && (
          <Link
            href={live.youtube_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-red-700"
          >
            <Youtube size={16} />
            Ver no YouTube
          </Link>
        )}
      </div>
    </article>
  );
}
