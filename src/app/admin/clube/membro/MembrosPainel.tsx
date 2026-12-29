"use client";

import { useState } from "react";
import { MembroDesktopRow } from "./MembroDesktopRow";
import { MembroMobileCard } from "./MembroMobileCard";
import { PainelCard } from "@/components/admin/PainelCard";
import { Users, CheckCircle, Clock, Search } from "lucide-react";

// O tipo é exportado para ser usado pelo Server Component também.
export type MembroComPessoa = {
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

interface MembrosPainelProps {
  membrosIniciais: MembroComPessoa[];
  erroInicial: string | null;
}

export function MembrosPainel({ membrosIniciais, erroInicial }: MembrosPainelProps) {
  // Estado para a busca (preparando para o futuro).
  const [busca, setBusca] = useState("");

  // Lógica de filtragem
  const membrosFiltrados = membrosIniciais.filter((m) => {
    const termo = busca.toLowerCase();
    const pessoa = m.pessoas;
    return (
      !termo ||
      pessoa?.nome?.toLowerCase().includes(termo) ||
      pessoa?.email?.toLowerCase().includes(termo) ||
      m.plano.toLowerCase().includes(termo) ||
      m.mercado_pago_preapproval_id?.toLowerCase().includes(termo)
    );
  });

  // Cálculos feitos com base na lista inicial (não filtrada)
  const totalMembros = membrosIniciais.length;
  const ativos = membrosIniciais.filter((m) => m.status === "ativo").length;
  const pendentes = membrosIniciais.filter((m) => m.status === "pendente").length;

  return (
    <>
      {/* Seção de Resumo com o componente reutilizável */}
      <section className="grid gap-4 md:grid-cols-3">
        <PainelCard icone={<Users />} titulo="Total de Membros" valor={totalMembros} tema="blue" />
        <PainelCard icone={<CheckCircle />} titulo="Ativos" valor={ativos} tema="green" />
        <PainelCard icone={<Clock />} titulo="Pendentes" valor={pendentes} tema="yellow" />
      </section>

      {/* Seção Principal com Filtros e a Lista */}
      <section className="rounded-[2rem] bg-white p-6 shadow-xl md:p-8">
        {erroInicial && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-800">
            Erro ao carregar membros: {erroInicial}
          </div>
        )}

        {/* Barra de Busca (preparada para interatividade) */}
        <div className="mb-6">
            <label className="mb-2 block text-sm font-black text-gray-700">Buscar Membro</label>
            <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                    type="text"
                    placeholder="Nome, e-mail, plano ou ID..."
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                    className="w-full rounded-full border-2 border-gray-200 py-3 pl-12 pr-4 text-sm font-bold text-gray-900 focus:border-red-500 focus:outline-none"
                />
            </div>
        </div>

        {/* Tabela Desktop */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-950 text-left text-white">
                <th className="p-4 font-black">Nome</th>
                <th className="p-4 font-black">Contato</th>
                <th className="p-4 font-black">Plano</th>
                <th className="p-4 font-black">Status</th>
                <th className="p-4 font-black">ID Mercado Pago</th>
                <th className="p-4 font-black">Data</th>
              </tr>
            </thead>
            <tbody>
              {membrosFiltrados.map((membro) => (
                <MembroDesktopRow key={membro.id} membro={membro} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Cards Mobile */}
        <div className="grid gap-4 md:hidden">
          {membrosFiltrados.map((membro) => (
            <MembroMobileCard key={membro.id} membro={membro} />
          ))}
        </div>

        {membrosFiltrados.length === 0 && !erroInicial && (
          <p className="mt-6 text-center font-bold text-gray-500">
            Nenhum membro encontrado com os critérios atuais.
          </p>
        )}
      </section>
    </>
  );
}
