// Em: src/components/admin/AdminHeader.tsx
import { type AdminUser } from "@/app/admin/lib/auth";
import { AdminHeaderClient } from "./AdminHeaderClient";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

async function getContador() {
  const { data, error } = await supabaseAdmin
    .from('analytics_page_views')
    .select('total_acessos, visitantes_unicos, updated_at')
    .eq('path', '/')
    .single();

  if (error || !data) {
    console.error("Erro ao buscar contador:", error?.message);
    return {
      acessos: 0,
      unicos: 0,
      dataAtualizacao: "N/A"
    };
  }

  const dataFormatada = format(new Date(data.updated_at), "dd/MM/yy, HH:mm", { locale: ptBR });
  
  return {
    acessos: data.total_acessos,
    unicos: data.visitantes_unicos,
    dataAtualizacao: dataFormatada,
  };
}

interface AdminHeaderProps {
  usuario: AdminUser | null;
}

export async function AdminHeader({ usuario }: AdminHeaderProps) {
  const contador = await getContador();
  
  return (
    <header className="rounded-2xl bg-white p-6 lg:p-8 shadow-sm border border-slate-100">
        <AdminHeaderClient usuario={usuario} contador={contador} />
    </header>
  );
}
