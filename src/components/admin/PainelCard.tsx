// Em: src/components/admin/PainelCard.tsx

import Link from "next/link";
import { ReactNode } from "react";

export interface PainelCardProps {
  titulo: string;
  valor: string;
  info?: string;
  linkHref?: string;
  linkTexto?: string;
  icone: ReactNode;
  tema?: "blue" | "green" | "emerald" | "yellow" | "gray" | "red" | "orange" | "purple";
}

const temas = {
  blue: {
    corIcone: "text-blue-600",
    corTexto: "text-blue-950",
    corFundo: "bg-blue-100",
  },
  green: {
    corIcone: "text-green-600",
    corTexto: "text-green-950",
    corFundo: "bg-green-100",
  },
  emerald: {
    corIcone: "text-emerald-600",
    corTexto: "text-emerald-950",
    corFundo: "bg-emerald-100",
  },
  yellow: {
    corIcone: "text-yellow-600",
    corTexto: "text-yellow-950",
    corFundo: "bg-yellow-100",
  },
  red: {
    corIcone: "text-red-600",
    corTexto: "text-red-950",
    corFundo: "bg-red-100",
  },
  orange: {
    corIcone: "text-orange-600",
    corTexto: "text-orange-950",
    corFundo: "bg-orange-100",
  },
  purple: {
    corIcone: "text-purple-600",
    corTexto: "text-purple-950",
    corFundo: "bg-purple-100",
  },
  gray: {
    corIcone: "text-gray-600",
    corTexto: "text-gray-950",
    corFundo: "bg-gray-100",
  },
};

export function PainelCard({
  titulo,
  valor,
  info,
  linkHref,
  linkTexto = "Ver detalhes",
  icone,
  tema = "gray",
}: PainelCardProps) {
  // Lógica de segurança: se o tema não existir, usa 'gray' como padrão.
  const temaConfig = temas[tema] || temas.gray;

  return (
    <article
      className={`flex flex-col justify-between rounded-3xl p-6 shadow-sm ${temaConfig.corFundo}`}
    >
      <div>
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-opacity-50 ${temaConfig.corIcone.replace('text-', 'bg-').replace('-600', '-100')}`}
          >
             {icone}
          </div>
          <div>
            <h3 className={`text-base font-bold ${temaConfig.corTexto}`}>{titulo}</h3>
          </div>
        </div>
        <p className={`mt-4 text-4xl font-black ${temaConfig.corTexto}`}>{valor}</p>
        {info && (
          <p className={`mt-2 text-sm font-medium ${temaConfig.corTexto} opacity-80`}>
            {info}
          </p>
        )}
      </div>

      {linkHref && (
        <div className="mt-5">
          <Link
            href={linkHref}
            className={`text-sm font-bold ${temaConfig.corTexto} opacity-90 transition-opacity hover:opacity-100`}
          >
            {linkTexto} &rarr;
          </Link>
        </div>
      )}
    </article>
  );
}
