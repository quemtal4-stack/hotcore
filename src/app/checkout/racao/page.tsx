import { redirect } from "next/navigation";
import { buscarKitRacao } from "@/lib/kits-checkout";
import { criarPreferenciaMercadoPago } from "@/lib/mercado-pago";

type PageProps = {
  searchParams: Promise<{
    kit?: string;
    produto?: string;
    quantidade?: string;
    valor?: string;
    kg?: string;
    admin?: string;
    teste?: string;
  }>;
};

function extrairLinkPagamento(resposta: unknown): string {
  if (typeof resposta === "string" && resposta.trim().length > 0) {
    return resposta;
  }

  if (typeof resposta === "object" && resposta !== null) {
    const obj = resposta as Record<string, unknown>;

    const candidatos = [
      obj.init_point,
      obj.sandbox_init_point,
      obj.url,
      obj.checkoutUrl,
    ];

    for (const candidato of candidatos) {
      if (typeof candidato === "string" && candidato.trim().length > 0) {
        return candidato;
      }
    }
  }

  return "";
}

export default async function CheckoutRacaoPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const kitId = params.kit || params.produto;
  const quantidadeParametro = Number(params.quantidade || 1);

  const quantidade =
    Number.isFinite(quantidadeParametro) && quantidadeParametro > 0
      ? quantidadeParametro
      : 1;

  if (!kitId) {
    redirect("/?erro=kit-racao-nao-informado#kits-racao");
  }

  const kit = buscarKitRacao(kitId);

  if (!kit) {
    redirect("/?erro=kit-racao-invalido#kits-racao");
  }

  const modoAdmin = params.admin === "true" || params.teste === "true";
  const valorParametro = Number(params.valor);

  const valorUnitario =
    modoAdmin && Number.isFinite(valorParametro) && valorParametro > 0
      ? valorParametro
      : kit.valorNumero;

  const kitPagamento = {
    id: kit.id,
    tipo: kit.tipo,
    titulo: kit.titulo,
    descricao: kit.descricao || kit.titulo,
    valor: valorUnitario,
    kg: kit.kg,
  };

  const resposta = await criarPreferenciaMercadoPago({
    kit: kitPagamento,
    quantidade,
  });

  const linkPagamento = extrairLinkPagamento(resposta);

  if (!linkPagamento) {
    redirect("/?erro=link-pagamento-nao-gerado#kits-racao");
  }

  redirect(linkPagamento);
}
