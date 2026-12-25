"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  Ingresso,
  ingressoEternizado,
  ingressosComuns,
  KG_INGRESSO_COMUM,
  KG_INGRESSO_ESPECIAL,
  META_DOACAO_KG,
  QUANTIDADE_INGRESSOS_COMUNS_PARA_ETERNIZADO,
  VALOR_INGRESSO_COMUM,
  VALOR_INGRESSO_ESPECIAL,
} from "@/data/ingressos";
import { useIngressosColecionaveisStore } from "@/stores/useIngressosColecionaveisStore";

type IngressoAmpliado = {
  numero: number;
  nome: string;
  imagem: string;
  especial?: boolean;
};

// Funções utilitárias
function formatarKg(valor: number) {
  return new Intl.NumberFormat("pt-BR").format(valor);
}

function formatarMoeda(valor: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}

// Componente do Card de Ingresso Comum
function CardIngressoComum({
  ingresso,
  escondidoNoMobile,
  abrirModal,
}: {
  ingresso: Ingresso;
  escondidoNoMobile: boolean;
  abrirModal: (ingresso: IngressoAmpliado) => void;
}) {
  const { quantidades, adicionar, remover } = useIngressosColecionaveisStore();

  const quantidadeSelecionada = quantidades[ingresso.id] ?? 0;
  const selecionado = quantidadeSelecionada > 0;
  const totalComuns = Object.values(quantidades).reduce((acc, q) => acc + q, 0);
  const atingiuLimite = totalComuns >= QUANTIDADE_INGRESSOS_COMUNS_PARA_ETERNIZADO;

  return (
    <article
      className={`overflow-hidden rounded-[2.5rem] border-2 bg-white shadow-xl transition ${
        escondidoNoMobile ? "hidden md:block" : ""
      } ${
        selecionado
          ? "border-red-500"
          : "border-transparent hover:border-red-200"
      }`}
    >
      <div className="grid gap-0 lg:grid-cols-[1.35fr_0.65fr]">
        <div className={`min-h-[460px] p-6 text-left transition md:min-h-[620px] ${selecionado ? "bg-red-50" : "bg-gradient-to-br from-[#fffaf0] to-white"}`}>
          <button type="button" onClick={() => abrirModal(ingresso)} className="group flex h-full w-full flex-col overflow-hidden rounded-[2rem] border-2 border-dashed border-gray-300 bg-white/70 text-left transition hover:border-red-300">
            <div className="relative min-h-[420px] w-full flex-1 overflow-hidden rounded-[1.8rem] bg-[#fff7e8] md:min-h-[560px]">
              <Image src={ingresso.imagem} alt={ingresso.nome} fill priority={ingresso.numero === 1} sizes="(max-width: 768px) 100vw, 70vw" className="object-contain p-2 transition duration-500 group-hover:scale-105" />
              <div className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-xs font-black uppercase tracking-wide text-red-600 shadow">Ingresso #{ingresso.numero}</div>
              <div className={`absolute right-4 top-4 rounded-full px-4 py-2 text-xs font-black uppercase tracking-wide shadow ${selecionado ? "bg-red-600 text-white" : "bg-white/90 text-gray-700"}`}>
                {selecionado ? `${quantidadeSelecionada} selecionado${quantidadeSelecionada === 1 ? "" : "s"}` : "Disponível"}
              </div>
              <div className="absolute bottom-4 right-4 rounded-full bg-gray-950 px-5 py-3 text-sm font-black uppercase tracking-wide text-white shadow-lg transition group-hover:bg-red-600">Ver maior</div>
            </div>
          </button>
        </div>
        <div className="flex flex-col justify-between gap-6 border-t border-gray-100 p-6 lg:border-l lg:border-t-0">
          <div>
            <p className="text-sm font-black uppercase tracking-wide text-red-600">Ingresso solidário</p>
            <h4 className="mt-2 text-2xl font-black">{ingresso.nome}</h4>
            <p className="mt-2 inline-flex rounded-full bg-red-50 px-4 py-2 text-sm font-black text-red-600">{ingresso.quantidade.toLocaleString("pt-BR")} unidades</p>
            <p className="mt-4 leading-relaxed text-gray-600">{ingresso.descricao}</p>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-500">Valor unitário</p>
            <p className="mt-1 text-4xl font-black text-red-600">{formatarMoeda(ingresso.preco)}</p>
            <div className="mt-5 rounded-3xl bg-gray-50 p-4">
              <p className="mb-3 text-center text-sm font-black uppercase tracking-wide text-gray-600">Quantidade escolhida</p>
              <div className="grid grid-cols-[56px_1fr_56px] items-center gap-3">
                <button type="button" onClick={() => remover(ingresso.id)} disabled={quantidadeSelecionada === 0} className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-200 text-3xl font-black text-gray-700 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400" aria-label={`Remover um ${ingresso.nome}`}>-</button>
                <div className="rounded-2xl bg-white px-4 py-3 text-center shadow-sm">
                  <p className="text-4xl font-black text-red-600">{quantidadeSelecionada}</p>
                  <p className="text-xs font-bold uppercase tracking-wide text-gray-500">unidade{quantidadeSelecionada === 1 ? "" : "s"}</p>
                </div>
                <button type="button" onClick={() => adicionar(ingresso.id)} disabled={atingiuLimite} className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-3xl font-black text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500" aria-label={`Adicionar um ${ingresso.nome}`}>+</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

// Componente do Card de Ingresso Especial
function CardIngressoEspecial({
  escondidoNoMobile,
  abrirModal,
}: {
  escondidoNoMobile: boolean;
  abrirModal: (ingresso: IngressoAmpliado) => void;
}) {
  const { quantidades, incluirSextoIngresso, alternarSextoIngresso } = useIngressosColecionaveisStore();

  if (!ingressoEternizado) return null;

  const totalComuns = Object.values(quantidades).reduce((acc, q) => acc + q, 0);
  const liberado = totalComuns === QUANTIDADE_INGRESSOS_COMUNS_PARA_ETERNIZADO;

  return (
    <article
      className={`overflow-hidden rounded-[2.5rem] border-2 bg-white shadow-xl transition ${
        escondidoNoMobile ? "hidden md:block" : ""
      } ${
        liberado
          ? incluirSextoIngresso
            ? "border-yellow-500"
            : "border-yellow-300"
          : "border-gray-200 opacity-85"
      }`}
    >
      <div className="grid gap-0 lg:grid-cols-[1.35fr_0.65fr]">
        <div className={`min-h-[460px] p-6 text-left transition md:min-h-[620px] ${liberado ? (incluirSextoIngresso ? "bg-yellow-50" : "bg-gradient-to-br from-yellow-50 to-white") : "bg-gray-100"}`}>
          <button type="button" onClick={() => abrirModal(ingressoEternizado)} className="group flex h-full w-full flex-col overflow-hidden rounded-[2rem] border-2 border-dashed border-yellow-300 bg-white/70 text-left transition hover:border-yellow-500">
            <div className="relative min-h-[420px] w-full flex-1 overflow-hidden rounded-[1.8rem] bg-[#fff7e8] md:min-h-[560px]">
              <Image src={ingressoEternizado.imagem} alt={ingressoEternizado.nome} fill sizes="(max-width: 768px) 100vw, 70vw" className="object-contain p-2 transition duration-500 group-hover:scale-105" />
              <div className="absolute left-4 top-4 rounded-full bg-yellow-400 px-4 py-2 text-xs font-black uppercase tracking-wide text-gray-950 shadow">{ingressoEternizado.nome}</div>
              <div className={`absolute right-4 top-4 rounded-full px-4 py-2 text-xs font-black uppercase tracking-wide shadow ${!liberado ? "bg-gray-300 text-gray-600" : incluirSextoIngresso ? "bg-yellow-600 text-white" : "bg-white/90 text-yellow-700"}`}>
                {!liberado ? "Bloqueado" : incluirSextoIngresso ? "Selecionado" : "Liberado"}
              </div>
              <div className="absolute bottom-4 right-4 rounded-full bg-gray-950 px-5 py-3 text-sm font-black uppercase tracking-wide text-white shadow-lg transition group-hover:bg-yellow-600">Ver maior</div>
            </div>
          </button>
        </div>
        <div className="flex flex-col justify-between gap-6 border-t border-gray-100 p-6 lg:border-l lg:border-t-0">
          <div>
            <p className="text-sm font-black uppercase tracking-wide text-yellow-700">Desbloqueio especial</p>
            <h4 className="mt-2 text-2xl font-black">{ingressoEternizado.nome}</h4>
            <p className="mt-4 leading-relaxed text-gray-600">{ingressoEternizado.detalheEspecial}</p>
            <p className="mt-4 leading-relaxed text-gray-600">{ingressoEternizado.descricao}</p>
            {!liberado && <p className="mt-4 rounded-2xl bg-gray-100 p-4 text-sm font-bold text-gray-600">Adicione {QUANTIDADE_INGRESSOS_COMUNS_PARA_ETERNIZADO} ingressos comuns para desbloquear.</p>}
            {liberado && <p className="mt-4 rounded-2xl bg-yellow-50 p-4 text-sm font-bold text-yellow-800">Ingresso especial liberado!</p>}
          </div>
          <div>
            <p className="text-sm font-bold text-gray-500">Valor</p>
            <p className="mt-1 text-4xl font-black text-yellow-700">{formatarMoeda(ingressoEternizado.preco)}</p>
            <button type="button" onClick={alternarSextoIngresso} disabled={!liberado} className={`mt-5 w-full rounded-full px-6 py-4 text-sm font-black uppercase tracking-wide transition disabled:cursor-not-allowed ${incluirSextoIngresso ? "bg-yellow-600 text-white hover:bg-yellow-700" : "bg-gray-900 text-white hover:bg-gray-800"} disabled:bg-gray-300 disabled:text-gray-600`}>
              {incluirSextoIngresso ? "Remover ingresso especial" : "Adicionar ingresso especial"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

// Componente do Resumo Lateral
function ResumoLateral() {
  const { quantidades, incluirSextoIngresso, irParaCadastro } = useIngressosColecionaveisStore();

  const quantidadeIngressosComuns = useMemo(() => {
    return Object.values(quantidades).reduce((total, q) => total + q, 0);
  }, [quantidades]);

  const podeContinuar = quantidadeIngressosComuns > 0;
  const quantidadeTotal = quantidadeIngressosComuns + (incluirSextoIngresso ? 1 : 0);
  const subtotalIngressos = quantidadeIngressosComuns * VALOR_INGRESSO_COMUM;
  const total = subtotalIngressos + (incluirSextoIngresso ? VALOR_INGRESSO_ESPECIAL : 0);
  const doacaoSelecionada = quantidadeIngressosComuns * KG_INGRESSO_COMUM + (incluirSextoIngresso ? KG_INGRESSO_ESPECIAL : 0);
  const doacaoRestante = Math.max(META_DOACAO_KG - doacaoSelecionada, 0);
  const percentual = Math.min((doacaoSelecionada / META_DOACAO_KG) * 100, 100);
  const larguraBarra = doacaoSelecionada > 0 ? Math.max(percentual, 0.5) : 0;

  return (
    <aside className="h-fit rounded-[2.5rem] bg-white p-6 shadow-xl lg:sticky lg:top-8">
      <p className="text-sm font-black uppercase tracking-wide text-red-600">Resumo solidário</p>
      <h2 className="mt-2 text-3xl font-black">Sua contribuição</h2>
      <div className="mt-6 rounded-3xl bg-[#fff2cc] p-5">
        <p className="text-sm font-black uppercase tracking-wide text-yellow-800">Termômetro da campanha</p>
        <div className="mt-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-3xl font-black">{formatarKg(doacaoSelecionada)} kg</p>
              <p className="text-sm text-gray-600">impacto simbólico</p>
            </div>
            <div className="text-right">
              <p className="font-black">{formatarKg(META_DOACAO_KG)} kg</p>
              <p className="text-sm text-gray-600">meta</p>
            </div>
          </div>
          <div className="mt-5 h-4 overflow-hidden rounded-full bg-white">
            <div className="h-full rounded-full bg-red-500 transition-all" style={{ width: `${larguraBarra}%` }} />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">Ainda faltam <strong>{formatarKg(doacaoRestante)} kg</strong> para atingir a meta.</p>
        </div>
      </div>
      <div className="mt-6 space-y-4 rounded-3xl bg-gray-50 p-5">
        <div className="flex justify-between gap-4 text-gray-700"><span>Ingressos comuns</span><strong>{quantidadeIngressosComuns}</strong></div>
        <div className="flex justify-between gap-4 text-gray-700"><span>Subtotal comuns</span><strong>{formatarMoeda(subtotalIngressos)}</strong></div>
        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between gap-4 text-gray-700"><span>6º ingresso</span><strong>{incluirSextoIngresso ? "Sim" : "Não"}</strong></div>
          {incluirSextoIngresso && <div className="mt-3 flex justify-between gap-4 text-gray-700"><span>Valor do 6º</span><strong>{formatarMoeda(VALOR_INGRESSO_ESPECIAL)}</strong></div>}
        </div>
        <div className="flex justify-between gap-4 border-t border-gray-200 pt-4 text-xl"><span className="font-black">Total</span><span className="font-black text-red-600">{formatarMoeda(total)}</span></div>
      </div>
      <button type="button" onClick={irParaCadastro} disabled={!podeContinuar} className="mt-6 w-full rounded-full bg-red-600 px-6 py-4 text-lg font-black text-white shadow-lg transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600">
        {podeContinuar ? "Continuar" : "Selecione um ingresso"}
      </button>
    </aside>
  );
}

// Componente do Modal
function ModalIngresso({
  ingresso,
  onClose,
}: {
  ingresso: IngressoAmpliado;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="relative flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden rounded-[2rem] bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 border-b border-gray-100 p-5 md:p-6">
          <div>
            <p className={`text-sm font-black uppercase tracking-wide ${ingresso.especial ? "text-yellow-700" : "text-red-600"}`}>
              {ingresso.especial ? "Ingresso especial" : `Ingresso #${ingresso.numero}`}
            </p>
            <h2 className="mt-1 text-2xl font-black md:text-4xl">{ingresso.nome}</h2>
          </div>
          <button type="button" onClick={onClose} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-100 text-2xl font-black text-gray-700 transition hover:bg-red-600 hover:text-white" aria-label="Fechar">×</button>
        </div>
        <div className="relative h-[75vh] w-full bg-[#fff7e8]">
          <Image src={ingresso.imagem} alt={ingresso.nome} fill sizes="100vw" className="object-contain p-4" priority />
        </div>
      </div>
    </div>
  );
}

// Componente Principal
export default function SecaoIngressosColecionaveis() {
  const [mostrarTodosMobile, setMostrarTodosMobile] = useState(false);
  const [modalIngresso, setModalIngresso] = useState<IngressoAmpliado | null>(null);

  return (
    <>
      <section className="px-4 pb-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_390px]">
          <div className="space-y-8">
            <div className="rounded-[2.5rem] bg-white p-8 shadow-xl md:p-10">
              <p className="text-sm font-black uppercase tracking-wide text-red-600">Escolha seus ingressos</p>
              <h2 className="mt-3 text-4xl font-black leading-tight">Sua coleção solidária começa aqui</h2>
              <p className="mt-5 max-w-4xl text-lg leading-relaxed text-gray-700">Combine até 5 ingressos comuns. Ao somar 5, o <strong>6º ingresso especial</strong> é liberado: <strong>{ingressoEternizado?.nome}</strong>.</p>
            </div>
            <div className="grid gap-8">
              {ingressosComuns.map((ingresso, index) => (
                <CardIngressoComum
                  key={ingresso.id}
                  ingresso={ingresso}
                  escondidoNoMobile={index > 0 && !mostrarTodosMobile}
                  abrirModal={setModalIngresso}
                />
              ))}
              {!mostrarTodosMobile && (
                <button type="button" onClick={() => setMostrarTodosMobile(true)} className="block w-full rounded-full bg-red-600 px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-red-700 md:hidden">
                  Ver os outros ingressos
                </button>
              )}
              <CardIngressoEspecial escondidoNoMobile={!mostrarTodosMobile} abrirModal={setModalIngresso} />
              {mostrarTodosMobile && (
                <button type="button" onClick={() => setMostrarTodosMobile(false)} className="block w-full rounded-full border border-red-200 bg-white px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-red-600 shadow-sm transition hover:bg-red-50 md:hidden">
                  Mostrar menos
                </button>
              )}
            </div>
          </div>
          <ResumoLateral />
        </div>
      </section>
      {modalIngresso && <ModalIngresso ingresso={modalIngresso} onClose={() => setModalIngresso(null)} />}
    </>
  );
}
