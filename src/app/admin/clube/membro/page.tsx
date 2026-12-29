// Em: src/app/admin/clube/membros/page.tsx (Refatorado)
import { verificarAdmin } from "@/app/admin/lib/auth";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { MembrosPainel, type MembroComPessoa } from "./MembrosPainel"; // Importamos o novo componente de UI
import { createErrorResponse } from "@/lib/api-helpers";

export const dynamic = "force-dynamic";

async function getMembros() {
  // A lógica de fetch foi encapsulada para melhor organização.
  const { data, error } = await supabaseAdmin
    .from("clube_membros")
    .select(
      `id, plano, valor, periodicidade, status, mercado_pago_preapproval_id, external_reference, created_at,
       pessoas (nome, email, whatsapp)`
    )
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erro ao buscar membros do clube:", error.message);
    // Retornamos o erro para ser tratado na UI.
    return { membros: [], error: error.message };
  }

  // Transformamos os dados para que correspondam ao nosso tipo `MembroComPessoa`.
  // Para cada membro, pegamos o primeiro (e único) item do array 'pessoas'.
  const membrosTratados = data.map(membro => ({
      ...membro,
      // Se 'pessoas' for um array, pegue o primeiro elemento; senão, deixe nulo.
      pessoas: Array.isArray(membro.pessoas) ? membro.pessoas[0] || null : null,
  }));

  // Agora a conversão é segura, pois os dados foram corrigidos.
  return { membros: (membrosTratados as MembroComPessoa[]) || [], error: null };
}

export default async function AdminClubeMembrosPage() {
  // As duas responsabilidades do Server Component: autenticação e busca de dados.
  const usuario = await verificarAdmin("/admin/clube/membro");
  const { membros, error } = await getMembros();

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <AdminHeader
          titulo="Clube de Membros"
          subtitulo="Assinaturas ativas, pendentes e histórico de membros."
          usuario={usuario}
        />
        {/* Delegamos toda a complexidade da UI para o componente cliente. */}
        <MembrosPainel membrosIniciais={membros} erroInicial={error} />
      </div>
    </div>
  );
}
