"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import Link from "next/link";

const TITULO = "Criar nova senha";
const SUBTITULO = "Digite sua nova senha nos campos abaixo para continuar.";

export default function AtualizarSenhaPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    async function validarSessaoRecuperacao() {
      const hash = window.location.hash.substring(1);
      const search = window.location.search.substring(1);

      const hashParams = new URLSearchParams(hash);
      const searchParams = new URLSearchParams(search);

      const token =
        hashParams.get("access_token") || searchParams.get("access_token");
      const refresh =
        hashParams.get("refresh_token") || searchParams.get("refresh_token");
      const type =
        hashParams.get("type") || searchParams.get("type");

      // Tipo esperado para recuperação de senha
      if (type && type !== "recovery") {
        setError("Link de recuperação inválido.");
        return;
      }

      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        console.error("Erro ao obter sessão:", sessionError);
      }

      if (session) {
        setAccessToken(session.access_token);
        setRefreshToken(session.refresh_token);
        return;
      }

      if (!token) {
        setError("Link de recuperação inválido ou expirado.");
        return;
      }

      const { error: setSessionError } = await supabase.auth.setSession({
        access_token: token,
        refresh_token: refresh || "",
      });

      if (setSessionError) {
        setError(
          "Não foi possível validar o link de recuperação. Ele pode ter expirado."
        );
        return;
      }

      setAccessToken(token);
      setRefreshToken(refresh);
    }

    validarSessaoRecuperacao();
  }, []);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSuccess(false);

    if (password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      if (accessToken) {
        await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken || "",
        });
      }

      const { error: updateError } = await supabase.auth.updateUser({
        password,
      });

      if (updateError) {
        setError(updateError.message);
        return;
      }

      setSuccess(true);

      await supabase.auth.signOut();

      setTimeout(() => {
        window.location.href = "/admin/login";
      }, 3000);
    } catch {
      setError("Ocorreu um erro inesperado. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-hotcore-light p-4">
      <section className="w-full max-w-md rounded-hotcore-card bg-white p-8 shadow-soft ring-1 ring-hotcore-border">
        <header className="text-center">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-hotcore-red">
            Redefinição de Senha
          </p>

          <h1 className="mt-4 text-3xl font-black text-hotcore-dark">
            {TITULO}
          </h1>

          <p className="mt-3 text-sm font-bold text-hotcore-gray">
            {SUBTITULO}
          </p>
        </header>

        {error && (
          <div
            role="alert"
            aria-live="assertive"
            className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-bold text-hotcore-danger ring-1 ring-red-100"
          >
            {error}
          </div>
        )}

        {success && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 rounded-xl bg-green-50 p-4 text-sm font-bold text-hotcore-success ring-1 ring-green-100"
          >
            Senha atualizada com sucesso! Redirecionando para o login...
          </div>
        )}

        {!success && (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-black text-hotcore-dark"
              >
                Nova senha
              </label>

              <input
                id="password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                autoComplete="new-password"
                placeholder="Digite a nova senha"
                className="mt-2 w-full rounded-xl border border-hotcore-border px-4 py-3 text-hotcore-dark outline-none transition focus:border-hotcore-red focus:ring-2 focus:ring-hotcore-red/20"
              />

              <p className="mt-2 text-xs font-semibold text-hotcore-gray">
                Mínimo de 6 caracteres.
              </p>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-black text-hotcore-dark"
              >
                Confirmar nova senha
              </label>

              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
                autoComplete="new-password"
                placeholder="Confirme a nova senha"
                className="mt-2 w-full rounded-xl border border-hotcore-border px-4 py-3 text-hotcore-dark outline-none transition focus:border-hotcore-red focus:ring-2 focus:ring-hotcore-red/20"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !accessToken}
              className="w-full rounded-hotcore-button bg-hotcore-red px-4 py-3 font-black text-white shadow-button transition hover:bg-hotcore-redDark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Atualizando..." : "Atualizar senha"}
            </button>
          </form>
        )}

        <div className="mt-6 text-center">
          <Link
            href="/admin/login"
            className="text-sm font-bold text-hotcore-red transition hover:text-hotcore-redDark hover:underline"
          >
            Voltar para o login
          </Link>
        </div>
      </section>
    </main>
  );
}
