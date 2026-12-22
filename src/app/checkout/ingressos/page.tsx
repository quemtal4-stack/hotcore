"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type DadosCadastro = {
  nome: string;
  email: string;
  telefone: string;
  cpf: string;
  ingressos: number;
  ingressosSelecionados?: string | null;
  sextoIngresso: boolean;
  quantidadeTotal: number;
  kgAlimentos: number;
  total: number;
  tipo: string;
  nomeProduto: string;
  produtoId?: string;
  eventoId?: string;
  municipio?: string;
  nomeIngressoEternizado?: string;
  colecionarIngresso: boolean | null;
  modoAdminTeste?: boolean;
  plano?: string;
  projeto?: string;
};

type ResultadoPagamento = {
  init_point?: string;
  sandbox_init_point?: string;
  url?: string;
  checkoutUrl?: string;
  external_reference?: string;
  externalReference?: string;
  erro?: string;
  error?: string;
};

function formatarMoeda(valor: number) {
  const valorSeguro = Number.isFinite(valor) ? valor : 0;

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valorSeguro);
}

function obterNumeroParametro(
  params: URLSearchParams,
  nome: string,
  padrao = 0,
) {
  const valor = Number(params.get(nome));

  if (!Number.isFinite(valor)) {
    return padrao;
  }

  return valor;
}

function parametroAtivo(params: URLSearchParams, nome: string) {
  const valor = params.get(nome)?.toLowerCase();

  return (
    valor === "sim" ||
    valor === "true" ||
    valor === "1" ||
    valor === "yes"
  );
}

function obterParametroBooleanoOpcional(
  params: URLSearchParams,
  nome: string,
): boolean | null {
  const valor = params.get(nome)?.toLowerCase();

  if (!valor) {
    return null;
  }

  if (
    valor === "sim" ||
    valor === "true" ||
    valor === "1" ||
    valor === "yes"
  ) {
    return true;
  }

  if (
    valor === "nao" ||
    valor === "não" ||
    valor === "false" ||
    valor === "0" ||
    valor === "no"
  ) {
    return false;
  }

  return null;
}

function limparNumero(valor: string) {
  return valor.replace(/\D/g, "");
}

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizarTexto(valor: string) {
  return valor
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function ehProjetoRevela(tipo: string) {
  return normalizarTexto(tipo).includes("projeto-revela");
}

function ehCotaProjetoRevela(tipo: string) {
  return normalizarTexto(tipo).includes("cota-projeto-revela");
}

function ehIngressoProjetoRevela(tipo: string) {
  return normalizarTexto(tipo).includes("ingresso-projeto-revela");
}

function valorPadraoProjetoRevela(tipo: string, plano?: string): number {
  if (ehCotaProjetoRevela(tipo)) {
    const planoNormalizado = normalizarTexto(plano || "");

    if (planoNormalizado.includes("semente")) return 100;
    if (planoNormalizado.includes("incentivador")) return 200;
    if (planoNormalizado.includes("desenvolvedor")) return 325;
    if (
      planoNormalizado.includes("adotante") ||
      planoNormalizado.includes("integral")
    ) {
      return 650;
    }

    return 0;
  }

  if (ehIngressoProjetoRevela(tipo)) {
    return 100;
  }

  return 0;
}

function extrairUrlPagamento(resultado: ResultadoPagamento): string | null {
  const url =
    resultado.init_point ||
    resultado.sandbox_init_point ||
    resultado.url ||
    resultado.checkoutUrl;

  return typeof url === "string" && url.trim().length > 0 ? url : null;
}

function textoSeguro(valor: unknown) {
  if (typeof valor === "string") {
    return valor.trim();
  }

  if (typeof valor === "number" && Number.isFinite(valor)) {
    return String(valor);
  }

  return "";
}

function numeroSeguro(valor: unknown, padrao = 0) {
  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return padrao;
  }

  return numero;
}

function booleanoOuNull(valor: unknown): boolean | null {
  if (typeof valor === "boolean") {
    return valor;
  }

  const texto = textoSeguro(valor).toLowerCase();

  if (!texto) {
    return null;
  }

  if (["sim", "true", "1", "yes"].includes(texto)) {
    return true;
  }

  if (["nao", "não", "false", "0", "no"].includes(texto)) {
    return false;
  }

  return null;
}

function obterCampoTexto(objeto: Record<string, unknown>, nomes: string[]) {
  for (const nome of nomes) {
    const valor = textoSeguro(objeto[nome]);

    if (valor) {
      return valor;
    }
  }

  return "";
}

function normalizarDadosSalvos(valor: unknown): Partial<DadosCadastro> | null {
  if (!valor || typeof valor !== "object") {
    return null;
  }

  const objeto = valor as Record<string, unknown>;
  const comprador =
    objeto.comprador && typeof objeto.comprador === "object"
      ? (objeto.comprador as Record<string, unknown>)
      : null;

  const origemPrincipal = objeto;
  const origemComprador = comprador || {};

  const nome =
    obterCampoTexto(origemPrincipal, [
      "nome",
      "nomeComprador",
      "nome_comprador",
      "compradorNome",
    ]) ||
    obterCampoTexto(origemComprador, ["nome", "nomeComprador"]);

  const email =
    obterCampoTexto(origemPrincipal, [
      "email",
      "emailComprador",
      "email_comprador",
      "compradorEmail",
    ]) || obterCampoTexto(origemComprador, ["email", "emailComprador"]);

  const telefone =
    obterCampoTexto(origemPrincipal, [
      "telefone",
      "whatsapp",
      "whatsappComprador",
      "whatsapp_comprador",
      "celular",
      "compradorTelefone",
    ]) ||
    obterCampoTexto(origemComprador, [
      "telefone",
      "whatsapp",
      "whatsappComprador",
      "celular",
    ]);

  const cpf =
    obterCampoTexto(origemPrincipal, [
      "cpf",
      "cpfComprador",
      "cpf_comprador",
      "documento",
      "compradorCpf",
    ]) ||
    obterCampoTexto(origemComprador, ["cpf", "cpfComprador", "documento"]);

  return {
    nome,
    email,
    telefone,
    cpf,
    ingressos: numeroSeguro(objeto.ingressos, 1),
    ingressosSelecionados:
      textoSeguro(objeto.ingressosSelecionados) ||
      textoSeguro(objeto.ingressos_selecionados) ||
      null,
    sextoIngresso:
      booleanoOuNull(objeto.sextoIngresso) ??
      booleanoOuNull(objeto.sexto_ingresso) ??
      false,
    quantidadeTotal:
      numeroSeguro(objeto.quantidadeTotal, 0) ||
      numeroSeguro(objeto.quantidade_total, 0) ||
      numeroSeguro(objeto.quantidade, 1),
    kgAlimentos:
      numeroSeguro(objeto.kgAlimentos, 0) ||
      numeroSeguro(objeto.kg_alimentos, 0),
    total:
      numeroSeguro(objeto.total, 0) ||
      numeroSeguro(objeto.valor, 0) ||
      numeroSeguro(objeto.valorTotal, 0),
    tipo: textoSeguro(objeto.tipo),
    nomeProduto:
      textoSeguro(objeto.nomeProduto) ||
      textoSeguro(objeto.titulo) ||
      textoSeguro(objeto.produto),
    produtoId:
      textoSeguro(objeto.produtoId) ||
      textoSeguro(objeto.produto_id) ||
      textoSeguro(objeto.produto),
    eventoId:
      textoSeguro(objeto.eventoId) ||
      textoSeguro(objeto.evento_id) ||
      textoSeguro(objeto.evento),
    municipio: textoSeguro(objeto.municipio),
    nomeIngressoEternizado: textoSeguro(objeto.nomeIngressoEternizado),
    colecionarIngresso:
      booleanoOuNull(objeto.colecionarIngresso) ??
      booleanoOuNull(objeto.colecionar) ??
      booleanoOuNull(objeto.enviarParaColecao),
    modoAdminTeste: booleanoOuNull(objeto.modoAdminTeste) ?? false,
    plano: textoSeguro(objeto.plano),
    projeto: textoSeguro(objeto.projeto),
  };
}

function lerDadosSessionStorage(): Partial<DadosCadastro> | null {
  if (typeof window === "undefined") return null;

  const chavesPossiveis = [
    "hotdogueres_cadastro",
    "hotdogueres_checkout_ingressos",
    "hotdogueres_cadastro_comprador",
    "hotdogueres_dados_comprador",
    "hotdogueres_dados_checkout",
    "checkout_ingressos",
    "dadosCadastro",
    "dados_comprador",
  ];

  for (const chave of chavesPossiveis) {
    try {
      const dadosSalvos = sessionStorage.getItem(chave);

      if (!dadosSalvos) {
        continue;
      }

      const parsed = JSON.parse(dadosSalvos);
      const normalizado = normalizarDadosSalvos(parsed);

      if (
        normalizado &&
        (normalizado.nome ||
          normalizado.email ||
          normalizado.telefone ||
          normalizado.cpf)
      ) {
        return normalizado;
      }
    } catch {
      continue;
    }
  }

  return null;
}

function lerPedidosLocalStorage(): unknown[] {
  if (typeof window === "undefined") return [];

  try {
    const dados = localStorage.getItem("hotdogueres_colecao_pedidos");

    if (!dados) return [];

    const parsed = JSON.parse(dados);

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function salvarDadosCheckout(dados: DadosCadastro) {
  if (typeof window === "undefined") return;

  try {
    sessionStorage.setItem("hotdogueres_cadastro", JSON.stringify(dados));
    sessionStorage.setItem("hotdogueres_checkout_ingressos", JSON.stringify(dados));
  } catch {
    return;
  }
}

export default function CheckoutIngressosPage() {
  const [dadosCadastro, setDadosCadastro] = useState<DadosCadastro | null>(null);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [processandoPagamento, setProcessandoPagamento] = useState(false);

  useEffect(() => {
    try {
      if (typeof window === "undefined") {
        setCarregando(false);
        return;
      }

      const params = new URLSearchParams(window.location.search);

      const modoAdminTeste =
        parametroAtivo(params, "admin") || parametroAtivo(params, "teste");

      const colecionarParametro =
        obterParametroBooleanoOpcional(params, "colecionar") ??
        obterParametroBooleanoOpcional(params, "colecionarIngresso");

      const tipo =
        params.get("tipo") ||
        (params.get("evento") || params.get("eventoId")
          ? "ingresso-evento"
          : "ingresso-solidario-colecionavel");

      const planoParam = params.get("plano") || "";
      const projetoParam = params.get("projeto") || "";

      const ehRevela =
        ehProjetoRevela(tipo) || projetoParam === "hot-dogueres-revela";

      const produtoId =
        params.get("produto") ||
        params.get("produtoId") ||
        params.get("evento") ||
        params.get("eventoId") ||
        "";

      const tituloParametro =
        params.get("titulo") ||
        (tipo === "cota-projeto-revela"
          ? `Cota mensal — ${planoParam || "Projeto Hot Dogueres Revela"}`
          : tipo === "ingresso-projeto-revela"
            ? "Ingresso comemorativo — Projeto Hot Dogueres Revela"
            : params.get("evento") || params.get("eventoId")
              ? "Ingresso de Evento Hot Dogueres"
              : "Ingresso Solidário");

      let valorDaUrl = obterNumeroParametro(params, "valor", 0);

      if (valorDaUrl <= 0 && ehRevela) {
        valorDaUrl = valorPadraoProjetoRevela(tipo, planoParam);
      }

      const quantidadeUrl = ehRevela
        ? 1
        : obterNumeroParametro(params, "quantidadeTotal", 1);

      const dadosSalvos = lerDadosSessionStorage();

      const nomeUrl =
        params.get("nome") ||
        params.get("nomeComprador") ||
        params.get("nome_comprador") ||
        "";

      const emailUrl =
        params.get("email") ||
        params.get("emailComprador") ||
        params.get("email_comprador") ||
        "";

      const telefoneUrl =
        params.get("telefone") ||
        params.get("whatsapp") ||
        params.get("whatsappComprador") ||
        params.get("whatsapp_comprador") ||
        "";

      const cpfUrl =
        params.get("cpf") ||
        params.get("cpfComprador") ||
        params.get("cpf_comprador") ||
        "";

      const ingressos = ehRevela
        ? 1
        : obterNumeroParametro(
            params,
            "ingressos",
            numeroSeguro(dadosSalvos?.ingressos, 1),
          );

      const valorFinal =
        valorDaUrl > 0
          ? valorDaUrl
          : numeroSeguro(dadosSalvos?.total, 0) > 0
            ? numeroSeguro(dadosSalvos?.total, 0)
            : ehRevela
              ? valorPadraoProjetoRevela(tipo, planoParam)
              : 20;

      const dadosMontados: DadosCadastro = {
        nome: nomeUrl || dadosSalvos?.nome || "",
        email: emailUrl || dadosSalvos?.email || "",
        telefone: telefoneUrl || dadosSalvos?.telefone || "",
        cpf: cpfUrl || dadosSalvos?.cpf || "",
        ingressos,
        ingressosSelecionados:
          params.get("ingressosSelecionados") ||
          dadosSalvos?.ingressosSelecionados ||
          null,
        sextoIngresso:
          obterParametroBooleanoOpcional(params, "sextoIngresso") ??
          dadosSalvos?.sextoIngresso ??
          false,
        quantidadeTotal:
          quantidadeUrl > 0
            ? quantidadeUrl
            : numeroSeguro(dadosSalvos?.quantidadeTotal, 1),
        kgAlimentos: ehRevela
          ? 0
          : obterNumeroParametro(
              params,
              "kgAlimentos",
              numeroSeguro(dadosSalvos?.kgAlimentos, 0),
            ),
        total: valorFinal,
        tipo: tipo || dadosSalvos?.tipo || "ingresso-solidario-colecionavel",
        nomeProduto: tituloParametro || dadosSalvos?.nomeProduto || "Ingresso Solidário",
        produtoId: produtoId || dadosSalvos?.produtoId || "",
        eventoId:
          params.get("evento") ||
          params.get("eventoId") ||
          dadosSalvos?.eventoId ||
          "",
        municipio: params.get("municipio") || dadosSalvos?.municipio || "",
        nomeIngressoEternizado:
          params.get("nomeIngressoEternizado") ||
          dadosSalvos?.nomeIngressoEternizado ||
          "",
        colecionarIngresso:
          colecionarParametro !== null
            ? colecionarParametro
            : dadosSalvos?.colecionarIngresso ?? null,
        modoAdminTeste,
        plano: planoParam || dadosSalvos?.plano || "",
        projeto: projetoParam || dadosSalvos?.projeto || "",
      };

      salvarDadosCheckout(dadosMontados);
      setDadosCadastro(dadosMontados);
    } catch {
      setErro("Não foi possível carregar os dados do checkout.");
    } finally {
      setCarregando(false);
    }
  }, []);

  const ehHotDogDay = dadosCadastro?.tipo === "hot-dog-day";

  const ehCotaRevela = dadosCadastro
    ? ehCotaProjetoRevela(dadosCadastro.tipo)
    : false;

  const ehIngressoRevela = dadosCadastro
    ? ehIngressoProjetoRevela(dadosCadastro.tipo)
    : false;

  const resumoProduto = useMemo(() => {
    if (!dadosCadastro) return "";

    if (dadosCadastro.tipo === "cota-projeto-revela") {
      return (
        dadosCadastro.nomeProduto ||
        `Cota mensal — ${dadosCadastro.plano || "Projeto Hot Dogueres Revela"}`
      );
    }

    if (dadosCadastro.tipo === "ingresso-projeto-revela") {
      return (
        dadosCadastro.nomeProduto ||
        "Ingresso comemorativo — Projeto Hot Dogueres Revela"
      );
    }

    if (dadosCadastro.tipo === "hot-dog-day") return "Ingresso Hot Dog Day";

    if (dadosCadastro.eventoId || dadosCadastro.tipo === "ingresso-evento") {
      return dadosCadastro.nomeProduto || "Ingresso de Evento Hot Dogueres";
    }

    return dadosCadastro.sextoIngresso
      ? "Ingresso Solidário Colecionável + 6º Especial"
      : "Ingresso Solidário Colecionável";
  }, [dadosCadastro]);

  const voltarParaCadastro = useCallback(() => {
    window.history.back();
  }, []);

  const atualizarColecionarIngresso = useCallback((valor: boolean) => {
    setDadosCadastro((dadosAtuais) => {
      if (!dadosAtuais) {
        return dadosAtuais;
      }

      const atualizados = {
        ...dadosAtuais,
        colecionarIngresso: valor,
      };

      salvarDadosCheckout(atualizados);

      return atualizados;
    });
  }, []);

  const validarDadosAntesDoPagamento = useCallback(() => {
    if (!dadosCadastro) {
      return "Dados do pedido não encontrados.";
    }

    if (!dadosCadastro.nome.trim()) {
      return "Nome do comprador não encontrado. Volte ao cadastro e preencha novamente.";
    }

    if (!validarEmail(dadosCadastro.email)) {
      return "E-mail do comprador inválido. Volte ao cadastro e corrija o e-mail.";
    }

    if (limparNumero(dadosCadastro.telefone).length < 10) {
      return "Telefone do comprador inválido. Volte ao cadastro e corrija o telefone.";
    }

    if (limparNumero(dadosCadastro.cpf).length !== 11) {
      return "CPF do comprador inválido. Volte ao cadastro e corrija o CPF.";
    }

    if (!dadosCadastro.quantidadeTotal || dadosCadastro.quantidadeTotal <= 0) {
      return "Quantidade inválida para gerar o pagamento.";
    }

    if (!dadosCadastro.total || dadosCadastro.total <= 0) {
      return "Valor inválido para gerar o pagamento.";
    }

    if (
      !ehCotaRevela &&
      !ehHotDogDay &&
      dadosCadastro.colecionarIngresso === null
    ) {
      return "Escolha se você deseja colecionar este ingresso.";
    }

    return "";
  }, [dadosCadastro, ehCotaRevela, ehHotDogDay]);

  const iniciarPagamento = useCallback(async () => {
    if (!dadosCadastro) {
      setErro("Dados do pedido não encontrados.");
      return;
    }

    const erroValidacao = validarDadosAntesDoPagamento();

    if (erroValidacao) {
      setErro(erroValidacao);
      return;
    }

    setErro("");
    setProcessandoPagamento(true);

    try {
      salvarDadosCheckout(dadosCadastro);

      const resposta = await fetch("/api/checkout/ingressos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: dadosCadastro.nome,
          nomeComprador: dadosCadastro.nome,
          nome_comprador: dadosCadastro.nome,

          email: dadosCadastro.email,
          emailComprador: dadosCadastro.email,
          email_comprador: dadosCadastro.email,

          telefone: dadosCadastro.telefone,
          whatsapp: dadosCadastro.telefone,
          whatsappComprador: dadosCadastro.telefone,
          whatsapp_comprador: dadosCadastro.telefone,

          cpf: dadosCadastro.cpf,
          cpfComprador: dadosCadastro.cpf,
          cpf_comprador: dadosCadastro.cpf,

          tipo: dadosCadastro.tipo,
          produto: dadosCadastro.produtoId || dadosCadastro.nomeProduto,
          produtoId: dadosCadastro.produtoId || "",
          eventoId: dadosCadastro.eventoId || "",
          evento: dadosCadastro.eventoId || "",
          municipio: dadosCadastro.municipio || "",
          titulo: resumoProduto,

          quantidade: dadosCadastro.quantidadeTotal,
          quantidadeTotal: dadosCadastro.quantidadeTotal,
          ingressos: dadosCadastro.ingressos,
          ingressosSelecionados: dadosCadastro.ingressosSelecionados || "",

          sextoIngresso: dadosCadastro.sextoIngresso,
          kgAlimentos: ehCotaRevela ? 0 : dadosCadastro.kgAlimentos,

          valor: dadosCadastro.total,
          total: dadosCadastro.total,

          nomeIngressoEternizado: dadosCadastro.nomeIngressoEternizado || "",

          colecionar: dadosCadastro.colecionarIngresso === true,
          colecionarIngresso: dadosCadastro.colecionarIngresso === true,
          enviarParaColecao: dadosCadastro.colecionarIngresso === true,
          permitirResgateColecaoDepois: true,

          admin: dadosCadastro.modoAdminTeste ? "true" : "false",
          teste: dadosCadastro.modoAdminTeste ? "true" : "false",

          plano: dadosCadastro.plano || "",
          projeto: dadosCadastro.projeto || "",
          rankingPontos: ehIngressoRevela ? 100 : 0,
        }),
      });

      const contentType = resposta.headers.get("content-type") || "";

      if (!contentType.includes("application/json")) {
        const texto = await resposta.text();
        console.error("Resposta não-JSON da API:", resposta.status, texto);
        throw new Error(
          `A API de pagamento retornou uma resposta inesperada (status ${resposta.status}). Verifique se a rota /api/checkout/ingressos existe.`,
        );
      }

      const resultado = (await resposta.json()) as ResultadoPagamento;

      if (!resposta.ok) {
        throw new Error(
          resultado.erro ||
            resultado.error ||
            "Não foi possível iniciar o pagamento.",
        );
      }

      const urlPagamento = extrairUrlPagamento(resultado);

      if (!urlPagamento) {
        throw new Error("A API não retornou o link de pagamento.");
      }

      const pedidosAtuais = lerPedidosLocalStorage();

      const novoPedido = {
        id: `pedido-${Date.now()}`,
        externalReference:
          resultado.external_reference || resultado.externalReference || "",
        nome: dadosCadastro.nome,
        email: dadosCadastro.email,
        telefone: dadosCadastro.telefone,
        cpf: dadosCadastro.cpf,
        produto: resumoProduto,
        produtoId: dadosCadastro.produtoId || "",
        eventoId: dadosCadastro.eventoId || "",
        municipio: dadosCadastro.municipio || "",
        tipo: dadosCadastro.tipo,
        quantidadeTotal: dadosCadastro.quantidadeTotal,
        ingressos: dadosCadastro.ingressos,
        ingressosSelecionados: dadosCadastro.ingressosSelecionados || "",
        sextoIngresso: dadosCadastro.sextoIngresso,
        kgAlimentos: ehCotaRevela ? 0 : dadosCadastro.kgAlimentos,
        valor: dadosCadastro.total,
        nomeIngressoEternizado: dadosCadastro.nomeIngressoEternizado || "",
        colecionarIngresso: dadosCadastro.colecionarIngresso === true,
        enviarParaColecao: dadosCadastro.colecionarIngresso === true,
        permitirResgateColecaoDepois: true,
        status: "pendente",
        criadoEm: new Date().toISOString(),
      };

      localStorage.setItem(
        "hotdogueres_colecao_pedidos",
        JSON.stringify([...pedidosAtuais, novoPedido]),
      );

      window.location.href = urlPagamento;
    } catch (error) {
      const mensagem =
        error instanceof Error
          ? error.message
          : "Erro inesperado ao iniciar pagamento.";

      setErro(mensagem);
      setProcessandoPagamento(false);
    }
  }, [
    dadosCadastro,
    ehCotaRevela,
    ehIngressoRevela,
    resumoProduto,
    validarDadosAntesDoPagamento,
  ]);

  if (carregando) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fff8e7] px-4">
        <div className="rounded-3xl bg-white p-8 text-center shadow-xl">
          <p className="text-lg font-black text-gray-900">
            Carregando checkout...
          </p>
        </div>
      </main>
    );
  }

  if (!dadosCadastro) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fff8e7] px-4">
        <div className="max-w-md rounded-3xl bg-white p-8 text-center shadow-xl">
          <h1 className="text-2xl font-black text-gray-900">
            Checkout não encontrado
          </h1>

          <p className="mt-3 text-gray-600">
            Não encontramos os dados do seu cadastro. Volte e preencha seus
            dados novamente.
          </p>

          <button
            type="button"
            onClick={() => {
              window.location.href = "/cadastro";
            }}
            className="mt-6 rounded-full bg-red-600 px-6 py-3 font-black text-white hover:bg-red-700"
          >
            Ir para cadastro
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fff8e7] px-4 py-8 text-gray-950">
      <section className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.75fr]">
        <div className="rounded-[2rem] bg-white p-8 shadow-xl">
          <button
            type="button"
            onClick={voltarParaCadastro}
            className="rounded-full bg-gray-100 px-4 py-2 text-sm font-black text-gray-700 hover:bg-gray-200"
          >
            Voltar
          </button>

          <p className="mt-6 inline-flex rounded-full bg-red-100 px-4 py-2 text-sm font-black uppercase tracking-wide text-red-600">
            Checkout Hot Dogueres
          </p>

          {dadosCadastro.modoAdminTeste && (
            <p className="mt-4 inline-flex rounded-full bg-yellow-100 px-4 py-2 text-sm font-black uppercase tracking-wide text-yellow-700">
              Modo teste admin ativo
            </p>
          )}

          <h1 className="mt-6 text-4xl font-black leading-tight text-gray-900 md:text-5xl">
            Confira seu pedido
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-gray-700">
            Revise os dados antes de seguir para o ambiente seguro de pagamento.
          </p>

          <div className="mt-8 rounded-3xl bg-gray-50 p-6">
            <h2 className="text-2xl font-black text-gray-900">
              Dados do comprador
            </h2>

            <div className="mt-5 space-y-4">
              <div className="flex flex-col gap-1 border-b border-gray-200 pb-3 sm:flex-row sm:justify-between">
                <span className="font-bold text-gray-500">Nome</span>
                <strong className="text-gray-900">
                  {dadosCadastro.nome || "Não informado"}
                </strong>
              </div>

              <div className="flex flex-col gap-1 border-b border-gray-200 pb-3 sm:flex-row sm:justify-between">
                <span className="font-bold text-gray-500">E-mail</span>
                <strong className="text-gray-900">
                  {dadosCadastro.email || "Não informado"}
                </strong>
              </div>

              <div className="flex flex-col gap-1 border-b border-gray-200 pb-3 sm:flex-row sm:justify-between">
                <span className="font-bold text-gray-500">
                  Telefone / WhatsApp
                </span>
                <strong className="text-gray-900">
                  {dadosCadastro.telefone || "Não informado"}
                </strong>
              </div>

              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                <span className="font-bold text-gray-500">CPF</span>
                <strong className="text-gray-900">
                  {dadosCadastro.cpf || "Não informado"}
                </strong>
              </div>
            </div>
          </div>

          {!ehCotaRevela && (
            <div className="mt-8 rounded-3xl border-2 border-yellow-300 bg-yellow-50 p-6">
              <p className="inline-flex rounded-full bg-yellow-400 px-4 py-2 text-xs font-black uppercase tracking-wide text-gray-950">
                Colecionador
              </p>

              <h2 className="mt-4 text-2xl font-black text-gray-950">
                Quer colecionar este ingresso?
              </h2>

              <p className="mt-3 text-sm font-bold leading-relaxed text-gray-700">
                Se escolher sim, após o pagamento aprovado este ingresso será
                enviado para a sua área do colecionador. Se escolher não, ele
                continuará contando normalmente para as metas de ingressos e de
                alimentos, mas não será colocado automaticamente na coleção.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => atualizarColecionarIngresso(true)}
                  className={`rounded-3xl border-2 p-5 text-left transition ${
                    dadosCadastro.colecionarIngresso === true
                      ? "border-green-600 bg-green-50 shadow-lg"
                      : "border-gray-200 bg-white hover:border-green-300"
                  }`}
                >
                  <span className="text-lg font-black text-green-700">
                    Sim, quero colecionar
                  </span>

                  <span className="mt-2 block text-sm font-bold leading-relaxed text-gray-600">
                    O ingresso será liberado na área do colecionador após a
                    confirmação do pagamento.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => atualizarColecionarIngresso(false)}
                  className={`rounded-3xl border-2 p-5 text-left transition ${
                    dadosCadastro.colecionarIngresso === false
                      ? "border-red-600 bg-red-50 shadow-lg"
                      : "border-gray-200 bg-white hover:border-red-300"
                  }`}
                >
                  <span className="text-lg font-black text-red-700">
                    Não, só quero ajudar
                  </span>

                  <span className="mt-2 block text-sm font-bold leading-relaxed text-gray-600">
                    Sua compra continuará ajudando as metas, mas o ingresso não
                    entrará automaticamente na coleção.
                  </span>
                </button>
              </div>

              <div className="mt-5 rounded-2xl bg-white p-4 text-sm font-bold leading-relaxed text-gray-700 shadow-sm">
                Se depois você se arrepender, poderemos criar a opção de resgate
                pela área do colecionador usando o CPF/e-mail da compra aprovada.
              </div>
            </div>
          )}

          {erro && (
            <div className="mt-6 rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-600">
              {erro}
            </div>
          )}

          <button
            type="button"
            onClick={iniciarPagamento}
            disabled={processandoPagamento}
            className="mt-8 w-full rounded-full bg-red-600 px-6 py-4 text-lg font-black text-white shadow-lg transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {processandoPagamento
              ? "Gerando pagamento..."
              : "Pagar com Mercado Pago"}
          </button>

          <p className="mt-4 text-center text-sm text-gray-500">
            Você será redirecionado para concluir o pagamento com segurança.
          </p>
        </div>

        <aside className="rounded-[2rem] bg-white p-8 shadow-xl">
          <p className="text-sm font-black uppercase tracking-wide text-red-600">
            Resumo do pedido
          </p>

          <h2 className="mt-2 text-3xl font-black text-gray-900">
            {ehHotDogDay
              ? "Hot Dog Day"
              : ehCotaRevela
                ? "Cota Mensal"
                : "Ingresso Solidário"}
          </h2>

          <div className="mt-8 space-y-4 rounded-3xl bg-gray-50 p-5">
            <div className="flex justify-between gap-4 text-gray-700">
              <span>Produto</span>
              <strong className="text-right">{resumoProduto}</strong>
            </div>

            {dadosCadastro.municipio && (
              <div className="flex justify-between gap-4 text-gray-700">
                <span>Município</span>
                <strong className="text-right">
                  {dadosCadastro.municipio}
                </strong>
              </div>
            )}

            <div className="flex justify-between gap-4 text-gray-700">
              <span>Quantidade total</span>
              <strong>{dadosCadastro.quantidadeTotal}</strong>
            </div>

            {!ehHotDogDay && !ehCotaRevela && (
              <>
                <div className="flex justify-between gap-4 text-gray-700">
                  <span>Ingressos normais</span>
                  <strong>{dadosCadastro.ingressos}</strong>
                </div>

                <div className="flex justify-between gap-4 text-gray-700">
                  <span>6º especial</span>
                  <strong>{dadosCadastro.sextoIngresso ? "Sim" : "Não"}</strong>
                </div>

                {dadosCadastro.nomeIngressoEternizado && (
                  <div className="flex justify-between gap-4 text-gray-700">
                    <span>Nome eternizado</span>
                    <strong className="text-right">
                      {dadosCadastro.nomeIngressoEternizado}
                    </strong>
                  </div>
                )}

                <div className="flex justify-between gap-4 text-gray-700">
                  <span>Doação abatida</span>
                  <strong>{dadosCadastro.kgAlimentos} kg</strong>
                </div>

                <div className="flex justify-between gap-4 text-gray-700">
                  <span>Colecionar ingresso</span>
                  <strong>
                    {dadosCadastro.colecionarIngresso === null
                      ? "Escolha obrigatória"
                      : dadosCadastro.colecionarIngresso
                        ? "Sim"
                        : "Não"}
                  </strong>
                </div>
              </>
            )}

            {dadosCadastro.modoAdminTeste && (
              <div className="flex justify-between rounded-2xl bg-yellow-100 p-3 text-yellow-800">
                <span className="font-black">Teste admin</span>
                <strong>{formatarMoeda(dadosCadastro.total)}</strong>
              </div>
            )}

            <div className="flex justify-between border-t border-gray-200 pt-4 text-xl">
              <span className="font-black text-gray-900">Total</span>
              <span className="font-black text-red-600">
                {formatarMoeda(dadosCadastro.total)}
              </span>
            </div>
          </div>

          <div className="mt-6 rounded-3xl bg-green-50 p-5">
            <p className="text-sm font-black uppercase tracking-wide text-green-700">
              Impacto nas metas
            </p>

            <p className="mt-2 text-sm font-bold leading-relaxed text-gray-700">
              Este pedido será enviado com a quantidade de ingressos e os quilos
              de alimentos para que o sistema possa atualizar os termômetros
              após o pagamento aprovado.
            </p>
          </div>

          <div className="mt-6 rounded-3xl bg-yellow-50 p-5">
            <p className="text-sm font-black uppercase tracking-wide text-yellow-700">
              Compra segura
            </p>

            <p className="mt-2 text-sm text-gray-700">
              Após clicar em pagar, o pedido será enviado para o Mercado Pago.
              A confirmação final dependerá do retorno do pagamento aprovado.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
