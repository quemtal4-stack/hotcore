// Em: src/app/admin/teste-compra/ProdutoTesteCard.tsx
import Image from "next/image";
import Link from "next/link";
// A função gerarUrlCheckout foi removida, pois era a fonte do problema.
import { formatarMoeda } from "@/lib/formatters";
import type { Produto } from "@/types/produtos";

interface ProdutoTesteCardProps {
  produto: Produto;
}

/**
 * Constrói a URL de checkout com base no tipo do produto.
 * Aponta para a API correta e adiciona os parâmetros necessários.
 */
function construirUrlCheckout(produto: Produto, membro: boolean): string {
  // O tipo é o nosso "GPS" para saber qual API chamar.
  const tipo = produto.tipo.toLowerCase();
  let endpoint = "";

  if (tipo.includes("loja solidária") || tipo.includes("camisa")) {
    endpoint = "/api/checkout/camisas";
  } else if (tipo.includes("assinatura") || tipo.includes("clube")) {
    endpoint = "/api/mercado-pago/assinatura";
  } else {
    // Padrão para Ingressos, Doações, etc.
    endpoint = "/api/checkout/ingressos";
  }

  // Prepara os dados para serem enviados como parâmetros de URL.
  const params: Record<string, string> = {
    nome: produto.titulo,
    produto: produto.titulo,
    titulo: produto.titulo,
    id: produto.id,
    valor: String(membro && produto.valor_membro ? produto.valor_membro : produto.valor),
    // Adiciona dados fixos para o teste de compra
    nomeComprador: "Admin Teste",
    emailComprador: "admin@hotdogueres.com.br",
    cpfComprador: "12345678900", // CPF de exemplo
    modoAdmin: "true",
  };

  const queryString = new URLSearchParams(params).toString();
  return `${endpoint}?${queryString}`;
}

export function ProdutoTesteCard({ produto }: ProdutoTesteCardProps) {
  // A lógica de geração de URL agora vive aqui, de forma segura e dinâmica.
  const urlCompraNormal = construirUrlCheckout(produto, false);
  const urlCompraMembro = construirUrlCheckout(produto, true);

  return (
    <article
      className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-5 shadow-lg"
    >
      <div className="flex-grow">
        {produto.imagem && (
          <div className="relative mb-4 h-56 w-full overflow-hidden rounded-xl bg-white p-2">
            <Image
              src={produto.imagem}
              alt={produto.titulo}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-contain p-2"
              unoptimized
            />
          </div>
        )}

        {produto.tipo && (
          <span className="mb-2 inline-block rounded-full bg-yellow-500 px-3 py-1 text-xs font-black uppercase text-black">
            {produto.tipo}
          </span>
        )}

        <h2 className="text-xl font-bold">{produto.titulo}</h2>

        {produto.descricao && (
          <p className="mt-2 text-sm text-zinc-400">{produto.descricao}</p>
        )}
      </div>

      <div className="mt-auto">
        <div className="mt-4 rounded-xl bg-zinc-950 p-4">
          <p className="text-sm text-zinc-400">Valor de teste:</p>

          <p className="text-2xl font-bold text-yellow-400">
            {formatarMoeda(produto.valor)}
          </p>

          {typeof produto.valor_membro === 'number' && (
            <p className="mt-2 text-sm text-zinc-300">
              Valor membro teste:{" "}
              <strong>{formatarMoeda(produto.valor_membro)}</strong>
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-3">
          <Link
            href={urlCompraNormal}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-white px-4 py-3 text-center font-bold text-black transition hover:bg-zinc-200"
          >
            Testar compra normal (R$ 1)
          </Link>

          {typeof produto.valor_membro === 'number' && (
            <Link
              href={urlCompraMembro}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-yellow-500 px-4 py-3 text-center font-bold text-black transition hover:bg-yellow-400"
            >
              Testar compra membro (R$ 1)
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
