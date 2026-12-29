import Link from "next/link";
import { type MembroComPessoa } from "./MembrosPainel";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatarData, formatarMoeda } from "@/lib/formatters";

interface MembroRowProps {
  membro: MembroComPessoa;
}

export function MembroDesktopRow({ membro }: MembroRowProps) {
  const pessoa = membro.pessoas;

  return (
    <tr className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
      <td className="p-4 font-bold">{pessoa?.nome || "—"}</td>
      <td className="p-4 text-gray-600">
        <div className="flex flex-col">
          <span>{pessoa?.email || "—"}</span>
          <span className="font-medium text-gray-800">{pessoa?.whatsapp || "—"}</span>
        </div>
      </td>
      <td className="p-4">
        <div className="flex flex-col">
          <span className="font-black capitalize">{membro.plano}</span>
          <span className="font-bold">{formatarMoeda(membro.valor)} / {membro.periodicidade}</span>
        </div>
      </td>
      <td className="p-4">
        <StatusBadge status={membro.status} />
      </td>
      <td className="p-4">
        {membro.mercado_pago_preapproval_id ? (
          <Link
            href={`https://www.mercadopago.com.br/subscriptions/${membro.mercado_pago_preapproval_id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
            title={membro.mercado_pago_preapproval_id}
          >
            ...{membro.mercado_pago_preapproval_id.slice(-8)}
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
}
