"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation"; // NOVO: Hooks do Next.js
import { supabase } from "@/lib/supabaseClient";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);
  
  const router = useRouter(); // NOVO: Instância do roteador
  const searchParams = useSearchParams(); // NOVO: Para ler parâmetros da URL

  // NOVO: Verifica se há uma mensagem de erro na URL ao carregar a página
  useEffect(() => {
    const erroParam = searchParams.get("erro");
    if (erroParam === "nao-autorizado") {
      setErro("Você não tem permissão de administrador.");
    }
  }, [searchParams]);


  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setErro("");
    setCarregando(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setCarregando(false);

    if (error) {
      setErro("E-mail ou senha inválidos. Verifique os dados e tente novamente.");
      return;
    }

    // ALTERADO: Lógica de redirecionamento inteligente
    const redirectTo = searchParams.get("redirect") || "/admin/painel";
    router.push(redirectTo); // Usa o roteador do Next.js
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-black text-gray-950"
        >
          E-mail
        </label>

        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-bold text-gray-950 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-black text-gray-950"
        >
          Senha
        </label>

        <input
          id="password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-bold text-gray-950 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200"
        />

        <div className="mt-2 text-right">
          <Link
            href="/redefinir-senha"
            className="text-sm font-bold text-red-700 hover:text-red-900"
          >
            Esqueci a senha
          </Link>
        </div>
      </div>

      {erro && (
        <div className="rounded-xl bg-red-50 p-3 text-center text-sm font-bold text-red-700">
          {erro}
        </div>
      )}

      <button
        type="submit"
        disabled={carregando}
        className="w-full rounded-full bg-gray-950 py-3 text-sm font-black text-white transition hover:bg-red-700 disabled:opacity-60"
      >
        {carregando ? "Aguarde..." : "Entrar"}
      </button>
    </form>
  );
}
