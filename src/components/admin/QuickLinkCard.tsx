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
      className="group flex items-center gap-5 rounded-2xl bg-white p-5 shadow-sm transition-all hover:bg-gray-50 hover:shadow-md hover:ring-2 hover:ring-red-500"
    >
      <div className="flex-shrink-0 rounded-full bg-gray-100 p-3 text-gray-600 transition group-hover:bg-red-100 group-hover:text-red-700">
        <Icon size={24} />
      </div>
      <div className="flex-grow">
        <h3 className="font-bold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <div className="flex-shrink-0 text-gray-300 transition group-hover:translate-x-1 group-hover:text-gray-500">
        <ChevronRight size={20} />
      </div>
    </Link>
  );
}
