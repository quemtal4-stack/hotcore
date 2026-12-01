import Link from "next/link";
import { verificarAdmin } from "@/app/admin/lib/auth";
import { AdminHeader } from "@/app/admin/_components/AdminHeader";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

type MembroComPessoa = {
  id: string;
  plano: string;
  valor: number;
  periodicidade: string;
  status: string;
  mercado_pago_preapproval_id: string | null;
  external_reference: string | null;
  created_at: string | null;
  pessoas: {
    nome: string | null;
    email: string | null;
    whatsapp: string | null;
  } | null;
};

function badgeStatus(status: string) {
  const classes: Record<string, string> = {
    ativo: "bg-green-100 text-green-800",
    pendente: "bg-yellow-100 text-yellow-800",
    cancelado: "bg-red-100 text-red-800",
    iniciando: "bg-gray-100 text-gray-800",
  };

  return classes[status] || "bg-gray-100 text-gray-800";
}

function formatarValor(valor: number | null) {
  if (typeof valor !== "number" || !Number.isFinite(valor)) {
    return "—";
  }

  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function formatarData(data: string | null) {
  if (!data) {
    return "—";
  }

  try {
    return new Date(data).toLocaleDateString("pt-BR");
  } catch {
    return data;
  }
}

export default async function AdminClubeMembrosPage() {
  const usuario = await verificarAdmin("/admin/clube/membro");

  const { data: membros, error } = await supabaseAdmin
    .from("clube_membros")
    .select(
      `
      id,
      plano,
      valor,
      periodicidade,
      status,
      mercado_pago_preapproval_id,
      external_reference,
      created_at,
      pessoas (
        nome,
        email,
        whatsapp
      )
    `,
    )
    .order("created_at", { ascending: false });

  const listaMembros = (membros as MembroComPessoa[] | null) || [];

  const totalMembros = listaMembros.length;
  const ativos = listaMembros.filter((m) => m.status === "ativo").length;
  const pendentes = listaMembros.filter((m) => m.status === "pendente").length;

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <AdminHeader
          titulo="Clube de Membros"
          subtitulo="Assinaturas ativas, pendentes e histórico de membros."
          usuario={usuario}
        />

        <section className="grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl bg-white p-5 shadow-xl">
            <p className="text-xs font-black uppercase text-gray-500">
              Total de membros
            </p>
            <p className="mt-2 text-3xl font-black text-gray-950">
              {totalMembros}
            </p>
          </article>

          <article className="rounded-2xl bg-white p-5 shadow-xl">
            <p className="text-xs font-black uppercase text-gray-500">
              Ativos
            </p>
            <p className="mt-2 text-3xl font-black text-green-700">
              {ativos}
            </p>
          </article>

          <article className="rounded-2xl bg-white p-5 shadow-xl">
            <p className="text-xs font-black uppercase text-gray-500">
              Pendentes
            </p>
            <p className="mt-2 text-3xl font-black text-yellow-600">
              {pendentes}
            </p>
          </article>
        </section>

        <section className="rounded-[2rem] bg-white p-6 shadow-xl md:p-8">
          {error && (
            <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-800">
              Erro ao carregar membros: {error.message}
            </div>
          )}

          {/* Tabela desktop */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-gray-950 text-left text-white">
                  <th className="p-4 font-black">Nome</th>
                  <th className="p-4 font-black">E-mail</th>
                  <th className="p-4 font-black">WhatsApp</th>
                  <th className="p-4 font-black">Plano</th>
                  <th className="p-4 font-black">Valor</th>
                  <th className="p-4 font-black">Período</th>
                  <th className="p-4 font-black">Status</th>
                  <th className="p-4 font-black">ID Mercado Pago</th>
                  <th className="p-4 font-black">Data</th>
                </tr>
              </thead>

              <tbody>
                {listaMembros.map((membro) => {
                  const pessoa = membro.pessoas;

                  return (
                    <tr
                      key={membro.id}
                      className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50"
                    >
                      <td className="p-4 font-bold">
                        {pessoa?.nome || "—"}
                      </td>
                      <td className="p-4 text-gray-600">
                        {pessoa?.email || "—"}
                      </td>
                      <td className="p-4 text-gray-600">
                        {pessoa?.whatsapp || "—"}
                      </td>
                      <td className="p-4 font-black capitalize">
                        {membro.plano}
                      </td>
                      <td className="p-4 font-black">
                        {formatarValor(membro.valor)}
                      </td>
                      <td className="p-4 capitalize">
                        {membro.periodicidade}
                      </td>
                      <td className="p-4">
                        <span
                          className={`inline-block rounded-full px-3 py-1 text-xs font-black ${badgeStatus(membro.status)}`}
                        >
                          {membro.status}
                        </span>
                      </td>
                      <td className="p-4">
                        {membro.mercado_pago_preapproval_id ? (
                          <Link
                            href={`https://www.mercadopago.com.br/subscriptions/${membro.mercado_pago_preapproval_id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            {membro.mercado_pago_preapproval_id}
                          </Link>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="p-4 text-gray-600">
                        {formatarData(membro.created_at)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Cards mobile */}
          <div className="grid gap-4 md:hidden">
            {listaMembros.map((membro) => {
              const pessoa = membro.pessoas;

              return (
                <article
                  key={membro.id}
                  className="rounded-2xl border border-gray-100 bg-gray-50 p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-black text-gray-950">
                      {pessoa?.nome || "Sem nome"}
                    </h3>
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-black ${badgeStatus(membro.status)}`}
                    >
                      {membro.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-gray-600">
                    {pessoa?.email || "—"}
                  </p>

                  <div className="mt-4 grid gap-2 text-sm">
                    <p>
                      <strong className="text-gray-800">Plano:</strong>{" "}
                      <span className="capitalize">{membro.plano}</span>
                    </p>
                    <p>
                      <strong className="text-gray-800">Valor:</strong>{" "}
                      {formatarValor(membro.valor)}
                    </p>
                    <p>
                      <strong className="text-gray-800">Período:</strong>{" "}
                      <span className="capitalize">
                        {membro.periodicidade}
                      </span>
                    </p>
                    <p>
                      <strong className="text-gray-800">WhatsApp:</strong>{" "}
                      {pessoa?.whatsapp || "—"}
                    </p>
                    <p>
                      <strong className="text-gray-800">Data:</strong>{" "}
                      {formatarData(membro.created_at)}
                    </p>
                    <p>
                      <strong className="text-gray-800">Mercado Pago:</strong>{" "}
                      {membro.mercado_pago_preapproval_id ? (
                        <Link
                          href={`https://www.mercadopago.com.br/subscriptions/${membro.mercado_pago_preapproval_id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          Ver assinatura
                        </Link>
                      ) : (
                        "—"
                      )}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {listaMembros.length === 0 && !error && (
            <p className="mt-6 text-center font-bold text-gray-500">
              Nenhum membro cadastrado ainda.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
