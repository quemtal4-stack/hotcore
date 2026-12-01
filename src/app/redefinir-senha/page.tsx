"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

const PAGE_TITLE = "Recuperação de Acesso";
const PAGE_HEADING = "Redefinir senha";

export default function RedefinirSenhaPage() {
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  function emailValido(valor: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setMensagem(null);
    setErro(null);

    if (!email.trim()) {
      setErro("Informe seu e-mail cadastrado.");
      return;
    }

    if (!emailValido(email)) {
      setErro("Informe um e-mail válido.");
      return;
    }

    setEnviando(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/redefinir-senha/atualizar`,
      });

      if (error) {
        setErro(error.message);
        return;
      }

      setMensagem(
        "Enviamos um link de redefinição para o seu e-mail. Verifique sua caixa de entrada e a pasta de spam."
      );
      setEmail("");
    } catch {
      setErro("Ocorreu um erro inesperado. Tente novamente em alguns instantes.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-hotcore-light p-4">
      <div className="w-full max-w-md rounded-hotcore-card bg-white p-8 shadow-soft">
        <header className="text-center">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-hotcore-red">
            {PAGE_TITLE}
          </p>

          <h1 className="mt-4 font-display text-3xl font-black text-hotcore-dark">
            {PAGE_HEADING}
          </h1>

          <p className="mt-3 text-sm font-bold text-hotcore-gray">
            Digite seu e-mail cadastrado e enviaremos um link seguro para criar
            uma nova senha.
          </p>
        </header>

        {erro && (
          <div
            role="alert"
            aria-live="assertive"
            className="mt-6 rounded-xl bg-hotcore-danger/10 p-4 text-sm font-bold text-hotcore-danger"
          >
            {erro}
          </div>
        )}

        {mensagem && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 rounded-xl bg-hotcore-success/10 p-4 text-sm font-bold text-hotcore-success"
          >
            {mensagem}
          </div>
        )}

        {!mensagem && (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-black text-hotcore-dark"
              >
                E-mail cadastrado
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                autoComplete="email"
                inputMode="email"
                placeholder="seu@email.com"
                className="mt-2 w-full rounded-xl border border-hotcore-border px-4 py-3 text-hotcore-dark outline-none transition focus:border-hotcore-red focus:ring-2 focus:ring-hotcore-red/20"
              />
            </div>

            <button
              type="submit"
              disabled={enviando}
              className="w-full rounded-hotcore-button bg-hotcore-red px-4 py-3 font-black text-white shadow-button transition hover:bg-hotcore-redDark disabled:cursor-not-allowed disabled:bg-hotcore-gray/40 disabled:shadow-none"
            >
              {enviando ? "Enviando link..." : "Enviar link de redefinição"}
            </button>
          </form>
        )}

        <div className="mt-6 text-center">
          <Link
            href="/admin/login"
            className="text-sm font-black text-hotcore-red transition hover:text-hotcore-redDark"
          >
            ← Voltar para o login
          </Link>
        </div>
      </div>
    </main>
  );
}
