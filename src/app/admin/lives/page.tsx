// Em: src/app/admin/lives/page.tsx (Refatorado)
import { verificarAdmin } from "../lib/auth";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { LiveCard } from "./LiveCard";
import { AdicionarLiveButton } from "./AdicionarLiveButton";
import { AlertCircle } from "lucide-react";

export const dynamic = "force-dynamic";

// Exportamos o tipo para ser usado pelo LiveCard
export type Live = {
    id: string;
    titulo: string;
    descricao: string | null;
    data_hora: string | null;
    youtube_url: string | null;
    status: string;
};

async function getLives(): Promise<{ lives: Live[], error: string | null }> {
    const { data, error } = await supabaseAdmin
        .from("lives")
        .select("id, titulo, descricao, data_hora, youtube_url, status")
        .order("data_hora", { ascending: false, nullsFirst: false });

    if (error) {
        console.error("Erro ao buscar lives:", error.message);
        return { lives: [], error: error.message };
    }

    return { lives: data || [], error: null };
}


export default async function AdminLivesPage() {
  const usuario = await verificarAdmin("/admin/lives");
  const { lives, error } = await getLives();

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 text-gray-950 md:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <AdminHeader
          titulo="Lives e Vídeos"
          subtitulo="Gerencie transmissões, agendas e links do YouTube."
          usuario={usuario}
        />

        <section className="rounded-3xl bg-white p-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-black text-gray-950">
              Conteúdo Agendado e Passado
            </h2>
            <AdicionarLiveButton />
          </div>

          {error && (
             <div className="mt-6 flex items-center justify-center gap-3 rounded-2xl bg-red-100 p-4 text-red-800">
                <AlertCircle className="h-6 w-6" />
                <span className="font-bold">Não foi possível carregar as lives: {error}</span>
            </div>
          )}

          {!error && lives.length === 0 && (
            <div className="mt-8 text-center">
                <p className="font-bold text-gray-500">Nenhuma live cadastrada ainda.</p>
                <p className="text-sm text-gray-400">Use o botão acima para adicionar a primeira.</p>
            </div>
          )}

          {lives.length > 0 && (
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {lives.map((live) => (
                <LiveCard key={live.id} live={live} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
