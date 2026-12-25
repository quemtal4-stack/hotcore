"use client";

import { useRouter } from "next/navigation";
import { useCarrinhoIngressos } from "@/hooks/useCarrinhoIngressos";
import { formatarNumero as formatarKg, formatarMoeda } from "@/lib/formatters";

export default function CarrinhoIngressosColecionaveis() {
  const router = useRouter();
  const {
    quantidadeComum,
    incluirSextoIngresso,
    sextoIngressoLiberado,
    total,
    kgAbatidos,
    quantidadeTotal,
    kgRestantes,
    percentual,
    diminuir,
    aumentar,
    alternarSextoIngresso,
    constantes,
  } = useCarrinhoIngressos();

  function continuarParaCadastro() {
    const params = new URLSearchParams({
      tipo: "ingresso-solidario-colecionavel",
      produto: "ingresso-solidario-colecionavel",
      titulo: "Ingresso Solidário Colecionável",
      ingressos: String(quantidadeComum),
      quantidade: String(quantidadeComum),
      quantidadeTotal: String(quantidadeTotal),
      sextoIngresso: incluirSextoIngresso ? "sim" : "nao",
      kgAlimentos: String(kgAbatidos),
      valor: String(total),
    });
    router.push(`/cadastro?${params.toString()}`);
  }

  return (
    <section className="mx-auto mt-12 max-w-6xl rounded-[2rem] bg-white p-6 shadow-xl md:p-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_390px]">
        {/* Coluna Principal de Informações */}
        <div>
          <p className="inline-flex rounded-full bg-red-100 px-4 py-2 text-sm font-black uppercase tracking-wide text-red-600">
            Ingressos solidários colecionáveis
          </p>
          <h2 className="mt-5 text-3xl font-black leading-tight text-gray-900 md:text-4xl">
            Monte sua coleção e ajude a reduzir a meta solidária
          </h2>
          <p className="mt-4 text-gray-600">
            Os ingressos colecionáveis do 1º ao 5º custam{" "}
            <strong>{formatarMoeda(constantes.VALOR_INGRESSO_COMUM)}</strong> cada. Ao completar 5 ingressos no mesmo
            CPF, o 6º ingresso colecionável especial é liberado por{" "}
            <strong>{formatarMoeda(constantes.VALOR_INGRESSO_ESPECIAL)}</strong>.
          </p>

          {/* Cards de Métricas */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-red-100 p-5">
              <p className="text-sm font-bold text-red-700">Meta da campanha</p>
              <p className="mt-2 text-3xl font-black text-red-700">{formatarKg(constantes.META_DOACAO_KG)} kg</p>
            </div>
            <div className="rounded-3xl bg-green-100 p-5">
              <p className="text-sm font-bold text-green-700">Sua compra reduz</p>
              <p className="mt-2 text-3xl font-black text-green-700">{formatarKg(kgAbatidos)} kg</p>
            </div>
            <div className="rounded-3xl bg-yellow-100 p-5">
              <p className="text-sm font-bold text-yellow-800">Total da coleção</p>
              <p className="mt-2 text-3xl font-black text-yellow-900">{quantidadeTotal} ingresso(s)</p>
            </div>
          </div>

          {/* Barra de Progresso */}
          <div className="mt-8 rounded-3xl border border-gray-200 bg-gray-50 p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-wide text-gray-500">Medidor de doação</p>
                <h3 className="mt-1 text-2xl font-black text-gray-900">Faltam {formatarKg(kgRestantes)} kg</h3>
              </div>
              <p className="font-black text-green-700">-{formatarKg(kgAbatidos)} kg com seus colecionáveis</p>
            </div>
            <div className="mt-5 h-5 overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-green-500 transition-all duration-500"
                style={{ width: `${Math.max(percentual, 0.5)}%` }}
              />
            </div>
            <div className="mt-3 flex justify-between text-sm font-bold text-gray-500">
              <span>0 kg</span>
              <span>{formatarKg(constantes.META_DOACAO_KG)} kg</span>
            </div>
          </div>
        </div>

        {/* Barra Lateral do Carrinho */}
        <aside className="rounded-[2rem] border border-gray-200 bg-gray-50 p-6">
          <p className="text-sm font-black uppercase tracking-wide text-red-600">Seu carrinho</p>
          <h3 className="mt-2 text-2xl font-black text-gray-900">Colecionáveis selecionados</h3>

          {/* Seletor de Ingressos Comuns */}
          <div className="mt-6 rounded-3xl bg-white p-5 shadow-sm">
            <p className="font-black text-gray-900">Ingressos colecionáveis 1º ao 5º</p>
            <p className="mt-1 text-sm text-gray-500">Liberados para compra</p>
            <p className="mt-2 text-sm font-bold text-red-600">{formatarMoeda(constantes.VALOR_INGRESSO_COMUM)} por unidade</p>
            <div className="mt-5 flex items-center justify-between">
              <button
                type="button"
                onClick={diminuir}
                disabled={quantidadeComum <= constantes.MIN_INGRESSOS_COMUNS_PARA_COMPRA}
                aria-label="Diminuir quantidade de ingressos colecionáveis"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-2xl font-black text-gray-700 transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
              >-</button>
              <span className="text-3xl font-black text-gray-900">{quantidadeComum}</span>
              <button
                type="button"
                onClick={aumentar}
                disabled={quantidadeComum >= constantes.MAX_INGRESSOS_COMUNS_POR_CPF}
                aria-label="Aumentar quantidade de ingressos colecionáveis"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-2xl font-black text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >+</button>
            </div>
            <p className="mt-4 text-center text-xs font-bold text-gray-500">Máximo de 5 ingressos comuns por CPF.</p>
          </div>

          {/* Seletor do 6º Ingresso */}
          <div
            className={`mt-5 rounded-3xl border p-5 transition ${
              sextoIngressoLiberado ? "border-yellow-300 bg-yellow-50" : "border-gray-200 bg-white opacity-70"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-black text-gray-900">6º ingresso colecionável especial</p>
                <p className="mt-1 text-sm text-gray-500">
                  {sextoIngressoLiberado ? "Liberado porque você selecionou 5 ingressos." : "Bloqueado até completar 5 ingressos no CPF."}
                </p>
                <p className="mt-2 text-sm font-bold text-yellow-700">{formatarMoeda(constantes.VALOR_INGRESSO_ESPECIAL)}</p>
              </div>
              <button
                type="button"
                onClick={alternarSextoIngresso}
                disabled={!sextoIngressoLiberado}
                aria-pressed={incluirSextoIngresso}
                className={`rounded-full px-4 py-2 text-sm font-black transition ${
                  incluirSextoIngresso ? "bg-green-600 text-white hover:bg-green-700" : "bg-gray-900 text-white hover:bg-gray-800"
                } disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500`}
              >{incluirSextoIngresso ? "Adicionado" : "Adicionar"}</button>
            </div>
          </div>
          
          {/* Resumo do Pedido */}
          <div className="mt-6 space-y-4 rounded-3xl bg-white p-5">
            <div className="flex justify-between text-gray-700">
              <span>Ingressos comuns</span><strong>{quantidadeComum}</strong>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>6º especial</span><strong>{incluirSextoIngresso ? "Sim" : "Não"}</strong>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>Total de ingressos</span><strong>{quantidadeTotal}</strong>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>Redução na meta</span><strong>{formatarKg(kgAbatidos)} kg</strong>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-4 text-xl">
              <span className="font-black text-gray-900">Total</span>
              <span className="font-black text-red-600">{formatarMoeda(total)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={continuarParaCadastro}
            className="mt-6 w-full rounded-full bg-red-600 px-6 py-4 text-lg font-black text-white shadow-lg transition hover:bg-red-700 active:scale-95"
          >
            Continuar com meus colecionáveis
          </button>
          <p className="mt-4 text-center text-sm text-gray-500">O CPF será confirmado na próxima etapa.</p>
        </aside>
      </div>
    </section>
  );
}
