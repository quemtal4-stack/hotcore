"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { obterVisitanteId } from "@/lib/visitor";

type RegistrarAcessoPaginaProps = {
  titulo?: string;
  incluirQueryString?: boolean;
};

export default function RegistrarAcessoPagina({
  titulo,
  incluirQueryString = false,
}: RegistrarAcessoPaginaProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const ultimoRegistroRef = useRef(""); // Ref para evitar registros duplicados

  useEffect(() => {
    if (!pathname) {
      return; // Ainda não navegou para uma rota
    }

    const queryString = searchParams.toString();
    const path = incluirQueryString && queryString ? `${pathname}?${queryString}` : pathname;

    // Se o path atual já foi registrado, não faz nada.
    if (ultimoRegistroRef.current === path) {
      return;
    }

    // Marca o path atual como registrado para evitar re-chamadas
    ultimoRegistroRef.current = path;

    const visitanteId = obterVisitanteId();
    const tituloPagina = titulo || document.title || pathname;

    async function registrarAcesso() {
      try {
        // A opção 'keepalive' permite que a requisição continue
        // mesmo que o usuário navegue para outra página.
        await fetch("/api/acessos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
          keepalive: true,
          body: JSON.stringify({
            path,
            titulo: tituloPagina,
            visitorId: visitanteId,
          }),
        });
      } catch (error) {
        console.error("Erro ao registrar acesso da página:", error);
      }
    }

    // Usa requestIdleCallback para registrar o acesso quando o navegador
    // estiver ocioso, minimizando o impacto na performance.
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      window.requestIdleCallback(registrarAcesso);
    } else {
      // Fallback para ambientes que não suportam a API
      registrarAcesso();
    }
    
  }, [pathname, searchParams, titulo, incluirQueryString]);

  // Este componente não renderiza nada
  return null;
}
