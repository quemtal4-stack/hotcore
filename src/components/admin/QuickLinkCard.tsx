// Em: src/components/admin/QuickLinkCard.tsx
import Link from "next/link";
import { type LucideIcon, ChevronRight } from "lucide-react";

interface QuickLinkCardProps {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export function QuickLinkCard({ href, title, description, icon: Icon }: QuickLinkCardProps) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-5 rounded-2xl bg-white p-5 shadow-sm transition-all hover:bg-slate-50 hover:shadow-md"
    >
      <div className="flex-shrink-0 rounded-xl bg-slate-100 p-3 text-slate-500 transition-colors group-hover:bg-red-100 group-hover:text-red-600">
        <Icon size={20} strokeWidth={2.5} />
      </div>
      <div className="flex-grow">
        <h3 className="font-bold text-slate-800">{title}</h3>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
      <div className="flex-shrink-0 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-slate-500">
        <ChevronRight size={20} strokeWidth={2.5} />
      </div>
    </Link>
  );
}
