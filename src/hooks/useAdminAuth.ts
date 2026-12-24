"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabaseClient";

type AdminUser = {
  id: string;
  nome?: string | null;
  email?: string | null;
  avatar_url?: string | null;
  role?: string | null;
};

type EstadoAdminAuth = {
  usuario: AdminUser | null;
  carregando: boolean;
  autorizado: boolean;
};

const ROLES_ADMIN = new Set(["admin", "super_admin", "administrador"]);

function normalizarRole(role: unknown) {
  if (typeof role !== "string") {
    return null;
  }

  return role.trim().toLowerCase();
}

function obterRoleUsuario(user: User) {
  const roleUserMetadata = normalizarRole(user.user_metadata?.role);
  const roleAppMetadata = normalizarRole(user.app_metadata?.role);

  return roleAppMetadata || roleUserMetadata;
}

function usuarioTemPermissaoAdmin(user: User) {
  const role = obterRoleUsuario(user);

  if (role && ROLES_ADMIN.has(role)) {
    return true;
  }

  const rolesAppMetadata = user.app_metadata?.roles;
  const rolesUserMetadata = user.user_metadata?.roles;

  const roles = Array.isArray(rolesAppMetadata)
    ? rolesAppMetadata
    : Array.isArray(rolesUserMetadata)
      ? rolesUserMetadata
      : [];

  return roles.some((item) => {
    const roleItem = normalizarRole(item);

    return roleItem ? ROLES_ADMIN.has(roleItem) : false;
  });
}

function montarUsuarioAdmin(user: User): AdminUser {
  return {
    id: user.id,
    nome: user.user_metadata?.nome || user.user_metadata?.full_name || null,
    email: user.email || null,
    avatar_url: user.user_metadata?.avatar_url || null,
    role: obterRoleUsuario(user),
  };
}

export function useAdminAuth() {
  const router = useRouter();

  const [estado, setEstado] = useState<EstadoAdminAuth>({
    usuario: null,
    carregando: true,
    autorizado: false,
  });

  useEffect(() => {
    let ativo = true;

    async function verificarSessao() {
      try {
        setEstado((estadoAtual) => ({
          ...estadoAtual,
          carregando: true,
        }));

        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) {
          throw error;
        }

        if (!session?.user) {
          if (ativo) {
            setEstado({
              usuario: null,
              carregando: false,
              autorizado: false,
            });
          }

          router.replace("/admin/login");
          return;
        }

        const user = session.user;

        if (!usuarioTemPermissaoAdmin(user)) {
          await supabase.auth.signOut();

          if (ativo) {
            setEstado({
              usuario: null,
              carregando: false,
              autorizado: false,
            });
          }

          router.replace("/admin/login");
          return;
        }

        if (ativo) {
          setEstado({
            usuario: montarUsuarioAdmin(user),
            carregando: false,
            autorizado: true,
          });
        }
      } catch (error) {
        console.error("Erro ao verificar sessão admin:", error);

        if (ativo) {
          setEstado({
            usuario: null,
            carregando: false,
            autorizado: false,
          });
        }

        router.replace("/admin/login");
      }
    }

    verificarSessao();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      verificarSessao();
    });

    return () => {
      ativo = false;
      subscription.unsubscribe();
    };
  }, [router]);

  return estado;
}
