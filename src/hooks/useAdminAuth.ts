"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type AdminUser = {
  id: string;
  nome?: string | null;
  email?: string | null;
  avatar_url?: string | null;
  role?: string | null;
};

export function useAdminAuth() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<AdminUser | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function verificarSessao() {
      try {
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) {
          throw error;
        }

        if (!session) {
          router.push("/admin/login");
          return;
        }

        const user = session.user;

        setUsuario({
          id: user.id,
          nome: user.user_metadata?.nome || user.user_metadata?.full_name || null,
          email: user.email || null,
          avatar_url: user.user_metadata?.avatar_url || null,
          role: user.user_metadata?.role || null,
        });
      } catch (error) {
        console.error("Erro ao verificar sessão admin:", error);
        router.push("/admin/login");
      } finally {
        setCarregando(false);
      }
    }

    verificarSessao();
  }, [router]);

  return { usuario, carregando };
}
