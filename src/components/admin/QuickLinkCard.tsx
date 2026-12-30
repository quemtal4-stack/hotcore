// Em: src/components/admin/QuickLinkCard.tsx
import Link from "next/link";
import { type ReactNode } from "react";
import { ChevronRight } from "lucide-react";

interface QuickLinkCardProps {
  href: string;
  icone: ReactNode;
  titulo: string;
  descricao: string;
}

export function QuickLinkCard({ href, icone, titulo, descricao }: QuickLinkCardProps) {
  return (
    <Link href={href} className="group block rounded-[2rem] bg-white p-6 shadow-xl transition-all hover:bg-red-50 hover:shadow-2xl hover:-translate-y-1">
      <div className="flex items-center gap-4">
        <div className="rounded-full bg-gray-100 p-3 text-gray-600 transition group-hover:bg-red-100 group-hover:text-red-700">
          {icone}
        </div>
        <h3 className="text-lg font-black text-gray-900">{titulo}</h3>
        <ChevronRight className="ml-auto h-5 w-5 text-gray-400 transition-transform group-hover:translate-x-1" />
      </div>
      <p className="mt-3 text-sm font-bold text-gray-500">{descricao}</p>
    </Link>
  );
}
