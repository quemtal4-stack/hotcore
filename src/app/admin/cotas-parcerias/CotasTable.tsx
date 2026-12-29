// Em: src/app/admin/cotas-parcerias/CotasTable.tsx (CORRETO)
import Link from "next/link";
import type { CotaParceria } from "@/types/parcerias";
import { modalidadesLabels, opcoesPermutaLabels } from "@/config/parcerias";
import { formatarMoeda } from "@/lib/formatters";
import { StatusBadge } from "@/components/admin/StatusBadge";

interface CotasTableProps {
  cotas: CotaParceria[];
  onToggleStatus: (id: string) => void;
  onRemove: (id: string) => void;
}

export function CotasTable({ cotas, onToggleStatus, onRemove }: CotasTableProps) {
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-xl">
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.25em] text-red-700">
            Modalidades cadastradas
          </p>
          <h2 className="mt-2 text-2xl font-black">Cotas e permutas disponíveis</h2>
        </div>
        <Link
          href="/cadastro-parceiro"
          className="rounded-full bg-yellow-300 px-5 py-3 text-center text-sm font-black text-gray-950 shadow-md transition hover:bg-yellow-400"
        >
          Ver cadastro parceiro
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200">
        <div className="max-h-[620px] overflow-auto">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead className="sticky top-0 z-10 bg-gray-950 text-white">
              <tr>
                <th className="px-4 py-3 font-black">Nome</th>
                <th className="px-4 py-3 font-black">Modalidade</th>
                <th className="px-4 py-3 font-black">Opção</th>
                <th className="px-4 py-3 font-black">Valor ref.</th>
                <th className="px-4 py-3 font-black">Status</th>
                <th className="px-4 py-3 font-black">Ações</th>
              </tr>
            </thead>
            <tbody>
              {cotas.map((cota) => (
                <CotaTableRow
                  key={cota.id}
                  cota={cota}
                  onToggleStatus={onToggleStatus}
                  onRemove={onRemove}
                />
              ))}
              {cotas.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-sm font-black text-gray-500">
                    Nenhuma modalidade cadastrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Sub-componente para a linha da tabela
function CotaTableRow({ cota, onToggleStatus, onRemove }: { cota: CotaParceria; onToggleStatus: (id: string) => void; onRemove: (id: string) => void; }) {
  return (
    <tr className="border-t border-gray-200 bg-white align-top transition hover:bg-red-50/50">
      <td className="px-4 py-4">
        <p className="font-black text-gray-950">{cota.nome}</p>
        <p className="mt-1 max-w-xs text-xs font-bold leading-relaxed text-gray-500">{cota.descricao}</p>
      </td>
      <td className="px-4 py-4 font-bold">{modalidadesLabels[cota.modalidade]}</td>
      <td className="px-4 py-4 font-bold">
        {cota.opcaoPermuta ? opcoesPermutaLabels[cota.opcaoPermuta] : "Não se aplica"}
      </td>
      <td className="px-4 py-4">
        <p className="font-black">{formatarMoeda(cota.valorReferencia)}</p>
        <p className="mt-1 text-xs font-bold text-gray-500">
          {cota.valorEditavel ? "Editável no contrato" : "Valor fixo"}
        </p>
      </td>
      <td className="px-4 py-4">
        <StatusBadge status={cota.ativa ? 'ativo' : 'inativo'} />
      </td>
      <td className="px-4 py-4">
        <div className="flex flex-col items-stretch gap-2">
          <button
            type="button"
            onClick={() => onToggleStatus(cota.id)}
            className="rounded-full bg-gray-950 px-4 py-2 text-xs font-black text-white transition hover:bg-red-700"
          >
            {cota.ativa ? "Desativar" : "Ativar"}
          </button>
          <button
            type="button"
            onClick={() => onRemove(cota.id)}
            className="rounded-full bg-red-100 px-4 py-2 text-xs font-black text-red-700 transition hover:bg-red-600 hover:text-white"
          >
            Remover
          </button>
        </div>
      </td>
    </tr>
  );
}
