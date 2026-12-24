import type { Produto } from "@/data/produtos";

type GerarUrlCheckoutParams = {
  produto: Produto;
  membro?: boolean;
  modoAdmin?: boolean;
};

function obterValorFinal({
  produto,
  membro,
  modoAdmin,
}: {
  produto: Produto;
  membro: boolean;
  modoAdmin: boolean;
}) {
  if (modoAdmin) {
    return 1;
  }

  if (membro && typeof produto.valorMembro === "number") {
    return produto.valorMembro;
  }

  return produto.valor;
}

function produtoEhIngresso(produto: Produto) {
  return (
    
    produto.tipo === "ingresso-colecionavel" ||
    produto.tipo === "ingresso-colecionavel-raro"
  );
}

export function gerarUrlCheckout({
  produto,
  membro = false,
  modoAdmin = false,
}: GerarUrlCheckoutParams) {
  const valorFinal = obterValorFinal({
    produto,
    membro,
    modoAdmin,
  });

  const tipoCheckout =
    produto.id === "hot-dog-day" ? "hot-dog-day" : produto.tipo;

  const parametros = new URLSearchParams({
    produto: produto.id,
    tipo: tipoCheckout,
    titulo: produto.titulo,
    quantidade: "1",
    valor: String(valorFinal),
  });

  if (produto.tipo === "kit-alimento" || produto.tipo === "kit-racao") {
    parametros.set("kit", produto.id);
  }

  if (typeof produto.kg === "number") {
    parametros.set("kg", String(produto.kg));
  }

  if (typeof produto.numero === "number") {
    parametros.set("numero", String(produto.numero));
  }

  if (typeof produto.colecaoAno === "number") {
    parametros.set("colecaoAno", String(produto.colecaoAno));
  }

  if (typeof produto.especial === "boolean") {
    parametros.set("especial", String(produto.especial));
  }

  if (membro) {
    parametros.set("membro", "true");
  }

  if (modoAdmin) {
    parametros.set("admin", "true");
    parametros.set("teste", "true");
    parametros.set("modoAdmin", "true");
    parametros.set("modoTeste", "true");
  }

  if (produtoEhIngresso(produto)) {
    parametros.set("ingresso", produto.titulo);
  }

  const checkoutUrl = produto.checkoutUrl || "/checkout";

  return `${checkoutUrl}?${parametros.toString()}`;
}
