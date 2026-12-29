// Em: src/app/admin/lives/AdicionarLiveButton.tsx
"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

export function AdicionarLiveButton() {
  return (
    <Link
      href="/admin/lives/nova"
      className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-5 py-3 text-sm font-black text-white shadow-lg transition-transform hover:scale-105 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
    >
      <Plus size={20} />
      Adicionar Nova Live
    </Link>
  );
}
