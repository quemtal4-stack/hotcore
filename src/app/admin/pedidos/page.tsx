export const dynamic = "force-dynamic";

import AdminHeader from "../_components/AdminHeader";
import { verificarAdmin } from "@/app/admin/lib/auth";
import { supabaseAdmin } from "@/lib/supabase-admin";

type Pedido = {
  id: string;
  external_reference: string | null;
  status: string | null;
  produto: string | null;
  nome_comprador: string | null;
  email_comprador: string | null;
  total_pedido: number | null;
  created_at: string | null;
  updated_at: string | null;
  payment_id: string | null;
};

function formatarValor(valor: number | null) {
  if (typeof valor !== "number" || !Number.isFinite(valor)) {
    return "—";
  }

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}

function formatarData(data: string | null) {
  if (!data) {
    return "—";
  }

  try {
    return new Date(data).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return data;
  }
}

function corDoStatus(status: string | null) {
  const s = (status || "").toLowerCase();

  if (s === "pago" || s === "approved" || s === "ativo") {
    return "bg-green-100 text-green-800";
  }

  if (
    s === "aguardando_pagamento" ||
    s === "pending" ||
    s === "in_process" ||
    s === "pendente"
  ) {
    return "bg-yellow-100 text-yellow-900";
  }

  if (s === "recusado" || s === "rejected" || s === "cancelado" || s === "cancelled") {
    return "bg-red-100 text-red-800";
  }

  if (s === "reembolsado" || s === "refunded" || s === "chargeback") {
    return "bg-gray-200 text-gray-800";
  }

  return "bg-yellow-100 text-yellow-900";
}

async function buscarPedidos(): Promise<Pedido[]> {
  const { data, error } = await supabaseAdmin
    .from("pedidos")
    .select(
      "id, external_reference, status, produto, nome_comprador, email_comprador, total_pedido, created_at, updated_at, payment_id",
    )
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    console.error("Erro ao buscar pedidos no admin:", error);
    return [];
  }

  return (data as Pedido[]) || [];
}

export default async function AdminPedidosPage() {
  const usuario = await verificarAdmin("/admin/pedidos");

  const pedidos = await buscarPedidos();

  return (
    <main className="min-h-screen bg-[#FFF8E7] px-4 py-8 text-gray-950 md:px-8">
      <div className="mx-auto max-w-7xl">
        <AdminHeader
          titulo="Pedidos"
          descricao="Acompanhe os pedidos feitos na loja, pagamentos do Mercado Pago e confirmações do webhook em tempo real."
          usuario={usuario}
        />

        {pedidos.length === 0 ? (
          <section className="rounded-3xl border-4 border-yellow-300 bg-yellow-50 p-8 text-center shadow-xl">
            <h2 className="text-2xl font-black text-yellow-900">
              Nenhum pedido encontrado
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm font-bold leading-relaxed text-yellow-900">
              Quando uma compra for aprovada pelo Mercado Pago e o webhook
              processar a notificação, o pedido vai aparecer aqui
              automaticamente.
            </p>
          </section>
        ) : (
          <section className="grid gap-5">
            {pedidos.map((pedido) => (
              <article
                key={pedido.id}
                className="rounded-3xl bg-white p-6 shadow-xl"
              >
                <div className="grid gap-4 md:grid-cols-6 md:items-center">
                  <div>
                    <p className="text-xs font-black uppercase text-gray-500">
                      Pedido
                    </p>
                    <p className="mt-1 font-black text-gray-950">
                      {pedido.external_reference || pedido.id}
                    </p>

                    {pedido.payment_id && (
                      <p className="mt-1 text-xs font-bold text-gray-400">
                        MP: {pedido.payment_id}
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase text-gray-500">
                      Cliente
                    </p>
                    <p className="mt-1 font-black text-gray-950">
                      {pedido.nome_comprador || "—"}
                    </p>

                    {pedido.email_comprador && (
                      <p className="mt-1 text-xs font-bold text-gray-500">
                        {pedido.email_comprador}
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase text-gray-500">
                      Produto
                    </p>
                    <p className="mt-1 font-black text-gray-950">
                      {pedido.produto || "—"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase text-gray-500">
                      Valor
                    </p>
                    <p className="mt-1 font-black text-green-700">
                      {formatarValor(pedido.total_pedido)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase text-gray-500">
                      Data
                    </p>
                    <p className="mt-1 font-black text-gray-950">
                      {formatarData(pedido.created_at)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase text-gray-500">
                      Status
                    </p>
                    <p
                      className={`mt-1 inline-block rounded-full px-4 py-2 text-xs font-black ${corDoStatus(
                        pedido.status,
                      )}`}
                    >
                      {pedido.status || "Desconhecido"}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        <section className="mt-8 rounded-3xl border-4 border-green-200 bg-green-50 p-6 shadow-xl">
          <h2 className="text-2xl font-black text-green-900">
            Integração ativa
          </h2>

          <p className="mt-3 text-sm font-bold leading-relaxed text-green-900">
            O webhook já consulta o pagamento no Mercado Pago e atualiza o
            status do pedido no banco de dados automaticamente. Novas compras
            aprovadas aparecem nesta lista em poucos segundos.
          </p>
        </section>
      </div>
    </main>
  );
}
