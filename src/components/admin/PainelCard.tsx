// Em: src/components/admin/PainelCard.tsx (Reutilizável)
import { type LucideIcon } from "lucide-react";
import Link from "next/link";

interface PainelCardProps {
  icon: LucideIcon; // <--- Deve ser 'icon'
  title: string;
  valor: string;
  info?: string;
  link?: {
    href: string;
    text: string; 
  };
}

export function PainelCard({ icon: Icon, title, valor, info, link }: PainelCardProps) {
  const content = (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-white p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl md:p-8">
      <div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
          <Icon size={24} strokeWidth={2.5} />
        </div>
        <p className="mt-4 text-sm font-bold text-slate-500">{title}</p>
      </div>
      <p className="mt-2 text-4xl font-extrabold text-slate-900">{valor}</p>
      {link && (
        <div className="absolute bottom-6 right-8 text-xs font-bold text-slate-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Ver &rarr;
        </div>
      )}
    </div>
  );

  if (link) {
    return (
      <Link href={link} className="group">
        {content}
      </Link>
    );
  }

  return content;
}
