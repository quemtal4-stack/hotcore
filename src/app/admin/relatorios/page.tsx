export const dynamic = "force-dynamic";

import Link from "next/link";
import AdminHeader from "../_components/AdminHeader";
import { verificarAdmin } from "../lib/auth";
import { supabaseAdmin } from "@/lib/supabase-admin";
import BotaoImprimirRelatorio from "./BotaoImprimirRelatorio";

<section className="mt-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
  <Link
    href="/admin/painel"
    className="rounded-full bg-white px-5 py-3 text-sm font-black text-red-700 shadow-md ring-1 ring-red-100 transition hover:bg-red-50"
  >
    ← Voltar ao painel
  </Link>

  <BotaoImprimirRelatorio />
</section>

type SearchParams = {
  ano?: string | string[];
  mes?: string | string[];
};

type AdminResumoVendasMensal = {
  mes_referencia: string;
  ano_referencia: number;
  numero_mes: number;
  itens_vendidos: number;
  pedidos_aprovados: number;
  valor_total_produtos: number;
  valor_total_frete: number;
  valor_total_geral: number;
  kg_alimentos_total: number;
  ingressos_simbolicos_total: number;
  ingressos_comuns_total: number;
  ingressos_eternizados_total: number;
  clube_membros_total: number;
  camisas_membros_total: number;
  camisas_nao_membros_total: number;
};

type AdminRelatorioVendasMensal = {
  mes_referencia: string;
  ano_referencia: number;
  numero_mes: number;
  grupo_produto: string;
  produto_relatorio: string;
  quantidade_vendida: number;
  valor_unitario_medio: number;
  valor_total: number;
  valor_frete_total: number;
  total_pedido_com_frete: number;
  kg_alimentos_total: number;
  ingressos_simbolicos_total: number;
  total_pedidos: number;
};

type AdminResumoVendasAnual = {
  ano_referencia: number;
  itens_vendidos: number;
  pedidos_aprovados: number;
  valor_total_produtos: number;
  valor_total_frete: number;
  valor_total_geral: number;
  kg_alimentos_total: number;
  ingressos_simbolicos_total: number;
  ingressos_comuns_total: number;
  ingressos_eternizados_total: number;
  clube_membros_total: number;
  camisas_membros_total: number;
  camisas_nao_membros_total: number;
};

type AdminRelatorioVendasAnual = {
  ano_referencia: number;
  grupo_produto: string;
  produto_relatorio: string;
  quantidade_vendida: number;
  valor_unitario_medio: number;
  valor_total: number;
  valor_frete_total: number;
  total_pedido_com_frete: number;
  kg_alimentos_total: number;
  ingressos_simbolicos_total: number;
  total_pedidos: number;
};

type AdminRelatoriosPageProps = {
  searchParams?: Promise<SearchParams>;
};

function pegarPrimeiroValor(valor?: string | string[]) {
  if (Array.isArray(valor)) {
    return valor[0];
  }

  return valor;
}

function obterAno(valor?: string | string[]) {
  const ano = Number(pegarPrimeiroValor(valor));

  if (Number.isFinite(ano) && ano >= 2024 && ano <= 2100) {
    return ano;
  }

  return new Date().getFullYear();
}

function obterMes(valor?: string | string[]) {
  const mes = Number(pegarPrimeiroValor(valor));

  if (Number.isFinite(mes) && mes >= 1 && mes <= 12) {
    return mes;
  }

  return new Date().getMonth() + 1;
}

function formatarMoeda(valor: number | null | undefined) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function formatarNumero(valor: number | null | undefined) {
  return Number(valor || 0).toLocaleString("pt-BR");
}

function formatarKg(valor: number | null | undefined) {
  return `${formatarNumero(valor)} kg`;
}

function nomeMes(mes: number) {
  const data = new Date(2026, mes - 1, 1);

  return data.toLocaleDateString("pt-BR", {
    month: "long",
  });
}

function formatarMesAno(ano: number, mes: number) {
  const nome = nomeMes(mes);

  return `${nome.charAt(0).toUpperCase()}${nome.slice(1)} de ${ano}`;
}

function getAnosFiltro(anoAtual: number) {
  const anos = new Set<number>();

  for (let ano = anoAtual - 2; ano <= anoAtual + 2; ano++) {
    anos.add(ano);
  }

  anos.add(2026);
  anos.add(2027);

  return Array.from(anos).sort((a, b) => b - a);
}

function CardIndicador({
  label,
  valor,
  descricao,
  cor = "text-red-700",
}: {
  label: string;
  valor: string;
  descricao: string;
  cor?: string;
}) {
  return (
    <article className="rounded-3xl bg-white p-5 shadow-xl">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-500">
        {label}
      </p>

      <p className={`mt-3 text-3xl font-black ${cor}`}>{valor}</p>

      <p className="mt-2 text-sm font-bold leading-relaxed text-gray-600">
        {descricao}
      </p>
    </article>
  );
}

function LinhaResumo({
  label,
  valor,
}: {
  label: string;
  valor: string | number;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-3 last:border-b-0">
      <span className="text-sm font-bold text-gray-600">{label}</span>

      <strong className="text-right text-sm font-black text-gray-950">
        {valor}
      </strong>
    </div>
  );
}

async function carregarResumoMensal(ano: number, mes: number) {
  const mesReferencia = `${ano}-${String(mes).padStart(2, "0")}-01`;

  const { data, error } = await supabaseAdmin
    .from("admin_resumo_vendas_mensal")
    .select("*")
    .eq("mes_referencia", mesReferencia)
    .maybeSingle();

  if (error) {
    throw new Error(`Erro ao carregar resumo mensal: ${error.message}`);
  }

  return data as AdminResumoVendasMensal | null;
}

async function carregarRelatorioMensal(ano: number, mes: number) {
  const mesReferencia = `${ano}-${String(mes).padStart(2, "0")}-01`;

  const { data, error } = await supabaseAdmin
    .from("admin_relatorio_vendas_mensal")
    .select("*")
    .eq("mes_referencia", mesReferencia)
    .order("grupo_produto", { ascending: true })
    .order("produto_relatorio", { ascending: true });

  if (error) {
    throw new Error(`Erro ao carregar relatório mensal: ${error.message}`);
  }

  return (data || []) as AdminRelatorioVendasMensal[];
}

async function carregarResumoAnual(ano: number) {
  const { data, error } = await supabaseAdmin
    .from("admin_resumo_vendas_anual")
    .select("*")
    .eq("ano_referencia", ano)
    .maybeSingle();

  if (error) {
    throw new Error(`Erro ao carregar resumo anual: ${error.message}`);
  }

  return data as AdminResumoVendasAnual | null;
}

async function carregarRelatorioAnual(ano: number) {
  const { data, error } = await supabaseAdmin
    .from("admin_relatorio_vendas_anual")
    .select("*")
    .eq("ano_referencia", ano)
    .order("grupo_produto", { ascending: true })
    .order("produto_relatorio", { ascending: true });

  if (error) {
    throw new Error(`Erro ao carregar relatório anual: ${error.message}`);
  }

  return (data || []) as AdminRelatorioVendasAnual[];
}

export default async function AdminRelatoriosPage({
  searchParams,
}: AdminRelatoriosPageProps) {
  const usuario = await verificarAdmin("/admin/relatorios");

  const params = searchParams ? await searchParams : {};
  const ano = obterAno(params.ano);
  const mes = obterMes(params.mes);
  const anosFiltro = getAnosFiltro(ano);

  const [
    resumoMensal,
    relatorioMensal,
    resumoAnual,
    relatorioAnual,
  ] = await Promise.all([
    carregarResumoMensal(ano, mes),
    carregarRelatorioMensal(ano, mes),
    carregarResumoAnual(ano),
    carregarRelatorioAnual(ano),
  ]);

  return (
    <main className="min-h-screen bg-[#FFF8E7] px-4 py-8 text-gray-950 md:px-8">
      <div className="mx-auto max-w-7xl">
        <AdminHeader
          titulo="Relatórios de Vendas"
          descricao="Acompanhe vendas mensais e anuais, produtos, valores, alimentos, ingressos, camisas e clube de membros."
          usuario={usuario}
        />

        <section className="mt-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/admin/painel"
            className="rounded-full bg-white px-5 py-3 text-sm font-black text-red-700 shadow-md ring-1 ring-red-100 transition hover:bg-red-50"
          >
            ← Voltar ao painel
          </Link>

          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.print();
              }
            }}
            className="rounded-full bg-gray-950 px-5 py-3 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-gray-800"
          >
            Imprimir relatório
          </button>
        </section>

        <section className="mt-6 rounded-3xl bg-white p-5 shadow-xl print:hidden">
          <form className="grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <label className="block">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-gray-500">
                Ano
              </span>

              <select
                name="ano"
                defaultValue={ano}
                className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-950 outline-none focus:border-red-500"
              >
                {anosFiltro.map((anoFiltro) => (
                  <option key={anoFiltro} value={anoFiltro}>
                    {anoFiltro}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-gray-500">
                Mês
              </span>

              <select
                name="mes"
                defaultValue={mes}
                className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-950 outline-none focus:border-red-500"
              >
                {Array.from({ length: 12 }, (_, index) => index + 1).map(
                  (mesFiltro) => (
                    <option key={mesFiltro} value={mesFiltro}>
                      {String(mesFiltro).padStart(2, "0")} —{" "}
                      {nomeMes(mesFiltro)}
                    </option>
                  ),
                )}
              </select>
            </label>

            <button
              type="submit"
              className="rounded-full bg-red-600 px-6 py-3 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-red-700"
            >
              Filtrar
            </button>
          </form>
        </section>

        <section className="mt-8 rounded-3xl bg-white p-6 shadow-xl">
          <div className="flex flex-col gap-2 border-b border-gray-100 pb-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-red-700">
                Relatório mensal
              </p>

              <h1 className="mt-2 text-3xl font-black text-gray-950">
                {formatarMesAno(ano, mes)}
              </h1>
            </div>

            <p className="text-sm font-bold text-gray-500">
              Somente pedidos aprovados entram nos totais.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-4">
            <CardIndicador
              label="Valor mensal"
              valor={formatarMoeda(resumoMensal?.valor_total_geral)}
              descricao="Total aprovado no mês"
              cor="text-green-700"
            />

            <CardIndicador
              label="Itens vendidos"
              valor={formatarNumero(resumoMensal?.itens_vendidos)}
              descricao="Quantidade total vendida"
            />

            <CardIndicador
              label="Alimentos"
              valor={formatarKg(resumoMensal?.kg_alimentos_total)}
              descricao="Impacto alimentar no mês"
              cor="text-green-700"
            />

            <CardIndicador
              label="Pedidos"
              valor={formatarNumero(resumoMensal?.pedidos_aprovados)}
              descricao="Pedidos aprovados no mês"
              cor="text-yellow-600"
            />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <article className="rounded-3xl bg-[#FFF8E7] p-5 shadow-inner">
              <h2 className="text-xl font-black text-gray-950">
                Resumo do mês
              </h2>

              <div className="mt-4">
                <LinhaResumo
                  label="Valor dos produtos"
                  valor={formatarMoeda(resumoMensal?.valor_total_produtos)}
                />

                <LinhaResumo
                  label="Frete"
                  valor={formatarMoeda(resumoMensal?.valor_total_frete)}
                />

                <LinhaResumo
                  label="Total geral"
                  valor={formatarMoeda(resumoMensal?.valor_total_geral)}
                />

                <LinhaResumo
                  label="Ingressos simbólicos"
                  valor={formatarNumero(
                    resumoMensal?.ingressos_simbolicos_total,
                  )}
                />

                <LinhaResumo
                  label="Ingressos comuns"
                  valor={formatarNumero(resumoMensal?.ingressos_comuns_total)}
                />

                <LinhaResumo
                  label="Ingressos eternizados"
                  valor={formatarNumero(
                    resumoMensal?.ingressos_eternizados_total,
                  )}
                />

                <LinhaResumo
                  label="Clube de membros"
                  valor={formatarNumero(resumoMensal?.clube_membros_total)}
                />

                <LinhaResumo
                  label="Camisas membros"
                  valor={formatarNumero(resumoMensal?.camisas_membros_total)}
                />

                <LinhaResumo
                  label="Camisas não membros"
                  valor={formatarNumero(
                    resumoMensal?.camisas_nao_membros_total,
                  )}
                />
              </div>
            </article>

            <article className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100">
              <div className="bg-gray-950 px-5 py-4 text-white">
                <h2 className="text-xl font-black">Produtos vendidos no mês</h2>
                <p className="mt-1 text-xs font-bold text-gray-300">
                  Separado por grupo, produto, quantidade, valor unitário médio
                  e total.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] border-collapse text-left text-sm">
                  <thead className="bg-red-50">
                    <tr>
                      <th className="px-4 py-3 font-black text-red-700">
                        Grupo
                      </th>
                      <th className="px-4 py-3 font-black text-red-700">
                        Produto
                      </th>
                      <th className="px-4 py-3 text-right font-black text-red-700">
                        Qtd.
                      </th>
                      <th className="px-4 py-3 text-right font-black text-red-700">
                        Unitário médio
                      </th>
                      <th className="px-4 py-3 text-right font-black text-red-700">
                        Total
                      </th>
                      <th className="px-4 py-3 text-right font-black text-red-700">
                        Kg
                      </th>
                      <th className="px-4 py-3 text-right font-black text-red-700">
                        Pedidos
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {relatorioMensal.length > 0 ? (
                      relatorioMensal.map((item) => (
                        <tr
                          key={`${item.grupo_produto}-${item.produto_relatorio}`}
                          className="border-t border-gray-100"
                        >
                          <td className="px-4 py-3 font-bold text-gray-700">
                            {item.grupo_produto}
                          </td>

                          <td className="px-4 py-3 font-black text-gray-950">
                            {item.produto_relatorio}
                          </td>

                          <td className="px-4 py-3 text-right font-bold">
                            {formatarNumero(item.quantidade_vendida)}
                          </td>

                          <td className="px-4 py-3 text-right font-bold">
                            {formatarMoeda(item.valor_unitario_medio)}
                          </td>

                          <td className="px-4 py-3 text-right font-black text-green-700">
                            {formatarMoeda(item.valor_total)}
                          </td>

                          <td className="px-4 py-3 text-right font-bold">
                            {formatarKg(item.kg_alimentos_total)}
                          </td>

                          <td className="px-4 py-3 text-right font-bold">
                            {formatarNumero(item.total_pedidos)}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-4 py-8 text-center font-bold text-gray-500"
                        >
                          Nenhuma venda aprovada encontrada para este mês.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </article>
          </div>
        </section>

        <section className="mt-8 rounded-3xl bg-white p-6 shadow-xl">
          <div className="flex flex-col gap-2 border-b border-gray-100 pb-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-red-700">
                Relatório anual
              </p>

              <h2 className="mt-2 text-3xl font-black text-gray-950">
                Acumulado de {ano}
              </h2>
            </div>

            <p className="text-sm font-bold text-gray-500">
              Histórico preservado para auditoria, consulta e Ranking do Bem.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-4">
            <CardIndicador
              label="Valor anual"
              valor={formatarMoeda(resumoAnual?.valor_total_geral)}
              descricao="Total aprovado no ano"
              cor="text-green-700"
            />

            <CardIndicador
              label="Itens vendidos"
              valor={formatarNumero(resumoAnual?.itens_vendidos)}
              descricao="Quantidade anual"
            />

            <CardIndicador
              label="Alimentos"
              valor={formatarKg(resumoAnual?.kg_alimentos_total)}
              descricao="Impacto acumulado no ano"
              cor="text-green-700"
            />

            <CardIndicador
              label="Pedidos"
              valor={formatarNumero(resumoAnual?.pedidos_aprovados)}
              descricao="Pedidos aprovados no ano"
              cor="text-yellow-600"
            />
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100">
            <div className="bg-gray-950 px-5 py-4 text-white">
              <h2 className="text-xl font-black">Produtos vendidos no ano</h2>
              <p className="mt-1 text-xs font-bold text-gray-300">
                Acumulado anual por produto e categoria.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] border-collapse text-left text-sm">
                <thead className="bg-yellow-50">
                  <tr>
                    <th className="px-4 py-3 font-black text-yellow-800">
                      Grupo
                    </th>
                    <th className="px-4 py-3 font-black text-yellow-800">
                      Produto
                    </th>
                    <th className="px-4 py-3 text-right font-black text-yellow-800">
                      Qtd.
                    </th>
                    <th className="px-4 py-3 text-right font-black text-yellow-800">
                      Unitário médio
                    </th>
                    <th className="px-4 py-3 text-right font-black text-yellow-800">
                      Total
                    </th>
                    <th className="px-4 py-3 text-right font-black text-yellow-800">
                      Kg
                    </th>
                    <th className="px-4 py-3 text-right font-black text-yellow-800">
                      Pedidos
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {relatorioAnual.length > 0 ? (
                    relatorioAnual.map((item) => (
                      <tr
                        key={`${item.grupo_produto}-${item.produto_relatorio}`}
                        className="border-t border-gray-100"
                      >
                        <td className="px-4 py-3 font-bold text-gray-700">
                          {item.grupo_produto}
                        </td>

                        <td className="px-4 py-3 font-black text-gray-950">
                          {item.produto_relatorio}
                        </td>

                        <td className="px-4 py-3 text-right font-bold">
                          {formatarNumero(item.quantidade_vendida)}
                        </td>

                        <td className="px-4 py-3 text-right font-bold">
                          {formatarMoeda(item.valor_unitario_medio)}
                        </td>

                        <td className="px-4 py-3 text-right font-black text-green-700">
                          {formatarMoeda(item.valor_total)}
                        </td>

                        <td className="px-4 py-3 text-right font-bold">
                          {formatarKg(item.kg_alimentos_total)}
                        </td>

                        <td className="px-4 py-3 text-right font-bold">
                          {formatarNumero(item.total_pedidos)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-4 py-8 text-center font-bold text-gray-500"
                      >
                        Nenhuma venda aprovada encontrada para este ano.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {resumoAnual && (
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <article className="rounded-3xl bg-[#FFF8E7] p-5 shadow-inner">
                <h3 className="font-black text-gray-950">Ingressos</h3>

                <div className="mt-3">
                  <LinhaResumo
                    label="Comuns"
                    valor={formatarNumero(resumoAnual.ingressos_comuns_total)}
                  />

                  <LinhaResumo
                    label="Eternizados"
                    valor={formatarNumero(
                      resumoAnual.ingressos_eternizados_total,
                    )}
                  />

                  <LinhaResumo
                    label="Simbólicos"
                    valor={formatarNumero(
                      resumoAnual.ingressos_simbolicos_total,
                    )}
                  />
                </div>
              </article>

              <article className="rounded-3xl bg-[#FFF8E7] p-5 shadow-inner">
                <h3 className="font-black text-gray-950">Camisas</h3>

                <div className="mt-3">
                  <LinhaResumo
                    label="Membros"
                    valor={formatarNumero(resumoAnual.camisas_membros_total)}
                  />

                  <LinhaResumo
                    label="Não membros"
                    valor={formatarNumero(
                      resumoAnual.camisas_nao_membros_total,
                    )}
                  />

                  <LinhaResumo
                    label="Total camisas"
                    valor={formatarNumero(
                      Number(resumoAnual.camisas_membros_total || 0) +
                        Number(resumoAnual.camisas_nao_membros_total || 0),
                    )}
                  />
                </div>
              </article>

              <article className="rounded-3xl bg-[#FFF8E7] p-5 shadow-inner">
                <h3 className="font-black text-gray-950">Clube e impacto</h3>

                <div className="mt-3">
                  <LinhaResumo
                    label="Clube de membros"
                    valor={formatarNumero(resumoAnual.clube_membros_total)}
                  />

                  <LinhaResumo
                    label="Kg alimentos"
                    valor={formatarKg(resumoAnual.kg_alimentos_total)}
                  />

                  <LinhaResumo
                    label="Valor anual"
                    valor={formatarMoeda(resumoAnual.valor_total_geral)}
                  />
                </div>
              </article>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
