// Em: src/app/admin/cotas-parcerias/CotasForm.tsx
import { modalidadesLabels, opcoesPermutaLabels } from "@/config/parcerias";
import type { CotaParceria, ModalidadeParceria, OpcaoPermuta } from "@/types/parcerias";
import { formatarMoeda } from "@/lib/formatters";

type FormState = Omit<CotaParceria, "id" | "valorReferencia" | "ativa"> & { valorReferencia: string; };

interface CotasFormProps {
  formState: FormState;
  onFormChange: (field: keyof FormState, value: any) => void;
  mostraOpcoesPermuta: boolean;
  valorNumerico: number;
  onAdicionar: () => void;
  onLimpar: () => void;
}

export function CotasForm({
  formState, onFormChange, mostraOpcoesPermuta, valorNumerico, onAdicionar, onLimpar,
}: CotasFormProps) {
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-xl">
      <div className="mb-5">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-red-700">Nova modalidade</p>
        <h2 className="mt-2 text-2xl font-black">Cadastro de cota ou permuta</h2>
      </div>

      <div className="flex flex-col gap-4">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-black">Nome da modalidade</span>
          <input value={formState.nome} onChange={(e) => onFormChange("nome", e.target.value)} placeholder="Ex.: Cota Alimentação..." className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none transition focus:border-red-500 focus:bg-white" />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-black">Modalidade</span>
          <select value={formState.modalidade} onChange={(e) => onFormChange("modalidade", e.target.value as ModalidadeParceria)} className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-black outline-none transition focus:border-red-500 focus:bg-white">
            {Object.entries(modalidadesLabels).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </label>

        {mostraOpcoesPermuta && (
          <label className="flex flex-col gap-2">
            <span className="text-sm font-black">Opção da permuta</span>
            <select value={formState.opcaoPermuta} onChange={(e) => onFormChange("opcaoPermuta", e.target.value as OpcaoPermuta)} className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-black outline-none transition focus:border-red-500 focus:bg-white">
              {Object.entries(opcoesPermutaLabels).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </label>
        )}

        <div className="grid gap-4 md:grid-cols-[1fr_auto]">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-black">Valor de referência</span>
            <input value={formState.valorReferencia} onChange={(e) => onFormChange("valorReferencia", e.target.value)} disabled={!formState.valorEditavel} placeholder="10000" className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none transition focus:border-red-500 focus:bg-white disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500" />
          </label>
          <label className="flex items-end">
            <span className="flex h-[46px] items-center gap-2 rounded-2xl bg-gray-100 px-4 text-sm font-black">
              <input type="checkbox" checked={formState.valorEditavel} onChange={(e) => onFormChange("valorEditavel", e.target.checked)} className="h-4 w-4 accent-red-600" />
              Editável
            </span>
          </label>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-black">Descrição</span>
          <textarea value={formState.descricao} onChange={(e) => onFormChange("descricao", e.target.value)} rows={5} placeholder="Descreva como essa modalidade aparecerá no contrato..." className="resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none transition focus:border-red-500 focus:bg-white" />
        </label>

        <div className="rounded-2xl bg-yellow-50 p-4 ring-1 ring-yellow-200">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-700">Prévia para contrato</p>
          <p className="mt-2 text-sm font-bold leading-relaxed text-gray-700">
            Modalidade: <strong>{modalidadesLabels[formState.modalidade]}</strong>
            {mostraOpcoesPermuta && <> — Opção: <strong>{opcoesPermutaLabels[formState.opcaoPermuta!]}</strong></>}.
            Valor de referência: <strong>{formatarMoeda(valorNumerico)}</strong>.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={onAdicionar} className="rounded-full bg-red-600 px-6 py-3 text-sm font-black text-white shadow-lg transition hover:bg-red-700">Adicionar modalidade</button>
          <button type="button" onClick={onLimpar} className="rounded-full bg-gray-950 px-6 py-3 text-sm font-black text-white shadow-lg transition hover:bg-gray-800">Limpar</button>
        </div>
      </div>
    </div>
  );
}
