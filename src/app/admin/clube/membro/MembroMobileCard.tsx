import Link from "next/link";
import { type MembroComPessoa } from "./MembrosPainel";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatarData, formatarMoeda } from "@/lib/formatters";

interface MembroCardProps {
  membro: MembroComPessoa;
}

export function MembroMobileCard({ membro }: MembroCardProps) {
    const pessoa = membro.pessoas;

    return (
        <article className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
            <div className="flex items-start justify-between gap-3">
                <h3 className="font-black text-gray-950">{pessoa?.nome || "Sem nome"}</h3>
                <StatusBadge status={membro.status} />
            </div>

            <p className="mt-2 text-sm text-gray-600">{pessoa?.email || "—"}</p>

            <div className="mt-4 grid gap-2 text-sm">
                <p><strong className="text-gray-800">Plano:</strong> <span className="capitalize">{membro.plano}</span></p>
                <p><strong className="text-gray-800">Valor:</strong> {formatarMoeda(membro.valor)} / {membro.periodicidade}</p>
                <p><strong className="text-gray-800">WhatsApp:</strong> {pessoa?.whatsapp || "—"}</p>
                <p><strong className="text-gray-800">Data:</strong> {formatarData(membro.created_at)}</p>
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
}
