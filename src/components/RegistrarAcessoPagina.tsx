"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

type RegistrarAcessoPaginaProps = {
  titulo?: string;
  incluirQueryString?: boolean;
};

const CHAVE_VISITANTE = "hotdogueres_visitante_id";

function gerarVisitanteId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `visitante-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

function obterVisitanteId() {
  if (typeof window === "undefined") {
    return "";
  }

  try {
    const visitanteSalvo = window.localStorage.getItem(CHAVE_VISITANTE);

    if (visitanteSalvo) {
      return visitanteSalvo;
    }

    const novoVisitanteId = gerarVisitanteId();

    window.localStorage.setItem(CHAVE_VISITANTE, novoVisitanteId);

    return novoVisitanteId;
  } catch {
    return gerarVisitanteId();
  }
}

export default function RegistrarAcessoPagina({
  titulo,
  incluirQueryString = false,
}: RegistrarAcessoPaginaProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const ultimoRegistroRef = useRef("");

  useEffect(() => {
    if (!pathname) {
      return;
    }

    const queryString = searchParams.toString();

    const path =
      incluirQueryString && queryString ? `${pathname}?${queryString}` : pathname;

    if (ultimoRegistroRef.current === path) {
      return;
    }

    ultimoRegistroRef.current = path;

    const visitanteId = obterVisitanteId();

    const tituloPagina =
      titulo ||
      (typeof document !== "undefined" ? document.title : "") ||
      pathname;

    async function registrarAcesso() {
      try {
        await fetch("/api/acessos", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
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

    registrarAcesso();
  }, [pathname, searchParams, titulo, incluirQueryString]);

  return null;
}
