"use client";

import Image from "next/image";
import { useMemo } from "react";
import {
  CAMISAS_EVENTOS,
  CamisaEvento,
  INGRESSOS_SIMBOLICOS_POR_CAMISA,
  KG_ALIMENTOS_POR_CAMISA,
  TamanhoCamisa,
} from "@/data/camisas";
import {
  FormularioCamisa,
  useCamisasStore,
} from "@/stores/useCamisasStore";

// --- Funções Utilitárias (Puras) ---
// Estas funções não dependem de estado e podem ficar aqui ou ir para um arquivo de utils.

function criarDataBrasil(dataISO: string) {
  return new Date(dataISO);
}

function formatarMoeda(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function formatarDataCompleta(dataISO: string) {
  return criarDataBrasil(dataISO).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatarDataCurta(data: Date) {
  return data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function subtrairDias(data: Date, dias: number) {
  const novaData = new Date(data);
  novaData.setDate(novaData.getDate() - dias);
  return novaData;
}

function somenteNumeros(valor: string) {
  return valor.replace(/\D/g, "");
}

function formatarCpf(valor: string) {
  const numeros = somenteNumeros(valor).slice(0, 11);
  return numeros
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1-$2");
}

function formatarTelefone(valor: string) {
  const numeros = somenteNumeros(valor).slice(0, 11);
  if (numeros.length <= 10) {
    return numeros.replace(/^(\d{2})(\d)/, "($1) $2").replace(/(\d{4})(\d)/, "$1-$2");
  }
  return numeros.replace(/^(\d{2})(\d)/, "($1) $2").replace(/(\d{5})(\d)/, "$1-$2");
}

function obterPeriodoPreVenda(camisa: CamisaEvento) {
  const dataEvento = criarDataBrasil(camisa.dataEvento);
  const abertura = subtrairDias(dataEvento, 60);
  const fechamento = subtrairDias(dataEvento, 15);
  return { abertura, fechamento };
}

function obterStatusPreVenda(camisa: CamisaEvento) {
  const hoje = new Date();
  const { abertura, fechamento } = obterPeriodoPreVenda(camisa);
  if (hoje < abertura) {
    return { status: "em-breve", texto: `Pré-venda abre em ${formatarDataCurta(abertura)}`, compraLiberada: false };
  }
  if (hoje > fechamento) {
    return { status: "encerrada", texto: "Pré-venda encerrada", compraLiberada: false };
  }
  return { status: "aberta", texto: `Pré-venda aberta até ${formatarDataCurta(fechamento)}`, compraLiberada: true };
}

function ordenarCamisasParaHome(camisas: CamisaEvento[]) {
  return [...camisas]
    .sort((a, b) => criarDataBrasil(a.dataEvento).getTime() - criarDataBrasil(b.dataEvento).getTime())
    .slice(0, 2);
}

// --- Componente do Card da Camisa ---

function CardCamisa({ camisa, primeiraCamisa }: { camisa: CamisaEvento; primeiraCamisa: boolean }) {
  const { getFormulario, atualizarFormulario, comprarCamisa, carregando } = useCamisasStore();
  
  const formulario = getFormulario(camisa.id);
  const status = obterStatusPreVenda(camisa);
  const { abertura, fechamento } = obterPeriodoPreVenda(camisa);

  const valorTotal = formulario.quantidade * camisa.valor;
  const ingressosTotal = formulario.quantidade * INGRESSOS_SIMBOLICOS_POR_CAMISA;
  const kgTotal = formulario.quantidade * KG_ALIMENTOS_POR_CAMISA;

  function alterarQuantidade(valor: number) {
    const novaQuantidade = Math.max(1, formulario.quantidade + valor);
    atualizarFormulario(camisa.id, { quantidade: novaQuantidade });
  }

  return (
    <article className={`rounded-[2rem] bg-white p-5 shadow-xl ring-1 ${primeiraCamisa ? "ring-red-100" : "ring-green-100"}`}>
      <p className={`inline-flex rounded-full px-4 py-2 text-xs font-black uppercase tracking-wide ${primeiraCamisa ? "bg-gray-950 text-white" : "bg-green-600 text-white"}`}>
        Camisa oficial de evento
      </p>

      <h2 className="mt-4 text-2xl font-black leading-tight text-gray-950">{camisa.titulo}</h2>
      <p className="mt-1 text-sm font-black uppercase tracking-wide text-red-600">{camisa.projeto}</p>
      <p className="mt-3 text-sm leading-relaxed text-gray-700">{camisa.descricao}</p>

      <div className="mt-4 rounded-2xl bg-yellow-50 p-4 text-sm font-bold leading-relaxed text-gray-800 ring-1 ring-yellow-200">
        <p className="font-black uppercase text-yellow-800">Como funciona a pré-venda</p>
        <p className="mt-2">A venda abre 60 dias antes do evento, fica disponível por 45 dias e encerra 15 dias antes da entrega.</p>
        <p className="mt-2"><strong>Pré-venda:</strong> {formatarDataCurta(abertura)} a {formatarDataCurta(fechamento)}</p>
        <p><strong>Entrega:</strong> {formatarDataCompleta(camisa.dataEvento)}</p>
        <p><strong>Retirada:</strong> {camisa.localRetirada}</p>
      </div>

      <div className="mt-4 rounded-2xl bg-red-50 p-4 text-center ring-1 ring-red-100">
        <p className="text-xs font-black uppercase tracking-wide text-red-600">Status</p>
        <p className={`mt-1 text-sm font-black ${status.compraLiberada ? "text-green-700" : "text-gray-700"}`}>{status.texto}</p>
      </div>

      <div className="relative mt-5 h-72 overflow-hidden rounded-[1.5rem] bg-gray-50 shadow-inner">
        <Image src={camisa.imagem} alt={camisa.titulo} fill sizes="(max-width: 1024px) 100vw, 520px" className="object-contain p-3" unoptimized />
      </div>
      
      <div className="mt-5 rounded-2xl bg-gray-50 p-4 shadow-sm">
        <p className="text-[10px] font-black uppercase tracking-wide text-gray-500">Cadastro para retirada</p>
        <div className="mt-3 grid gap-3">
          <input type="text" value={formulario.nomeCompleto} onChange={(e) => atualizarFormulario(camisa.id, { nomeCompleto: e.target.value })} placeholder="Nome completo" className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-950 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100" />
          <input type="text" value={formulario.cpf} onChange={(e) => atualizarFormulario(camisa.id, { cpf: formatarCpf(e.target.value) })} placeholder="CPF" inputMode="numeric" className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-950 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100" />
          <input type="text" value={formulario.telefone} onChange={(e) => atualizarFormulario(camisa.id, { telefone: formatarTelefone(e.target.value) })} placeholder="Telefone/WhatsApp" inputMode="tel" className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-950 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100" />
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-gray-50 p-4 shadow-sm">
        <p className="text-[10px] font-black uppercase tracking-wide text-gray-500">Escolha o tamanho</p>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {(["P", "M", "G", "GG", "XG"] as TamanhoCamisa[]).map((t) => (
            <button key={t} type="button" onClick={() => atualizarFormulario(camisa.id, { tamanho: t })} className={`rounded-full px-3 py-3 text-xs font-black transition ${formulario.tamanho === t ? (primeiraCamisa ? "bg-red-600 text-white shadow-md" : "bg-green-600 text-white shadow-md") : "bg-white text-gray-950 hover:bg-red-50"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-3">
        <button type="button" onClick={() => alterarQuantidade(-1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl font-black text-red-600 shadow-md transition hover:bg-red-100">-</button>
        <span className="min-w-10 text-center text-2xl font-black text-gray-950">{formulario.quantidade}</span>
        <button type="button" onClick={() => alterarQuantidade(1)} className={`flex h-10 w-10 items-center justify-center rounded-full text-xl font-black text-white shadow-md transition ${primeiraCamisa ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"}`}>+</button>
      </div>

      <div className="mt-5 rounded-2xl bg-gray-50 p-4 text-center shadow-sm">
        <p className="text-[10px] font-black uppercase text-gray-500">Total da compra</p>
        <p className="mt-1 text-2xl font-black text-gray-950">{formatarMoeda(valorTotal)}</p>
        <p className="mt-1 text-xs font-bold text-green-700">{ingressosTotal} ingressos simbólicos + {kgTotal} kg de alimentos</p>
      </div>

      <button type="button" onClick={() => comprarCamisa(camisa, status)} disabled={carregando === camisa.id || !status.compraLiberada} className={`mt-5 flex w-full justify-center rounded-full px-5 py-3 text-xs font-black uppercase tracking-wide text-white shadow-lg transition disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600 ${primeiraCamisa ? "bg-gray-950 hover:bg-gray-800" : "bg-green-600 hover:bg-green-700"}`}>
        {carregando === camisa.id ? "Gerando pagamento..." : (status.compraLiberada ? "Comprar camisa" : "Pré-venda indisponível")}
      </button>
    </article>
  );
}


// --- Componente Principal ---

export default function SecaoCamisasEventos() {
  const camisasHome = useMemo(() => ordenarCamisasParaHome(CAMISAS_EVENTOS), []);

  return (
    <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2">
      {camisasHome.map((camisa, index) => (
        <CardCamisa
          key={camisa.id}
          camisa={camisa}
          primeiraCamisa={index === 0}
        />
      ))}
    </div>
  );
}
