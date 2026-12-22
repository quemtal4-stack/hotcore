"use client";

import { Suspense, type FormEvent, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const VALOR_INGRESSO_COLECIONAVEL = 20;
const VALOR_SEXTO_INGRESSO = 80;
const VALOR_HOT_DOG_DAY = 20;

type PerfilRanking = "pessoa-fisica" | "empresa";
type SegmentoEmpresarial = "alimentacao" | "racao" | "geral";

type IngressoSelecionadoResumo = {
  rotulos: string[];
  quantidadeTotal: number;
};

function limparNumero(valor: string) {
  return valor.replace(/\D/g, "");
}

function formatarMoeda(valor: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}

function formatarCpf(valor: string) {
  const limpo = limparNumero(valor).slice(0, 11);

  return limpo
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/^(\d{3})\.(\d{3})\.(\d{3})(\d)/, "$1.$2.$3-$4");
}

function formatarCnpj(valor: string) {
  const limpo = limparNumero(valor).slice(0, 14);

  return limpo
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/^(\d{2})\.(\d{3})\.(\d{3})(\d)/, "$1.$2.$3/$4")
    .replace(
      /^(\d{2})\.(\d{3})\.(\d{3})\/(\d{4})(\d)/,
      "$1.$2.$3/$4-$5",
    );
}

function formatarTelefone(valor: string) {
  const limpo = limparNumero(valor).slice(0, 11);

  if (limpo.length <= 10) {
    return limpo
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }

  return limpo
    .replace(/^(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validarCPF(cpf: string) {
  const limpo = limparNumero(cpf);

  if (limpo.length !== 11) {
    return false;
  }

  if (/^(\d)\1{10}$/.test(limpo)) {
    return false;
  }

  let soma = 0;

  for (let i = 0; i < 9; i++) {
    soma += Number(limpo[i]) * (10 - i);
  }

  let resto = (soma * 10) % 11;

  if (resto === 10 || resto === 11) {
    resto = 0;
  }

  if (resto !== Number(limpo[9])) {
    return false;
  }

  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += Number(limpo[i]) * (11 - i);
  }

  resto = (soma * 10) % 11;

  if (resto === 10 || resto === 11) {
    resto = 0;
  }

  return resto === Number(limpo[10]);
}

function validarCNPJ(cnpj: string) {
  const limpo = limparNumero(cnpj);

  if (limpo.length !== 14) {
    return false;
  }

  if (/^(\d)\1{13}$/.test(limpo)) {
    return false;
  }

  const calcularDigito = (base: string, pesos: number[]) => {
    const soma = base
      .split("")
      .reduce(
        (acumulado, numero, index) =>
          acumulado + Number(numero) * pesos[index],
        0,
      );

    const resto = soma % 11;

    return resto < 2 ? 0 : 11 - resto;
  };

  const primeiroDigito = calcularDigito(
    limpo.slice(0, 12),
    [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2],
  );

  const segundoDigito = calcularDigito(
    limpo.slice(0, 13),
    [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2],
  );

  return (
    primeiroDigito === Number(limpo[12]) &&
    segundoDigito === Number(limpo[13])
  );
}

function booleanoParametro(valor: string | null) {
  if (!valor) {
    return false;
  }

  const normalizado = valor.toLowerCase().trim();

  return (
    normalizado === "true" ||
    normalizado === "1" ||
    normalizado === "sim" ||
    normalizado === "yes"
  );
}

function numeroParametro(valor: string | null, padrao: number) {
  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return padrao;
  }

  return numero;
}

function inteiroParametro(valor: string | null, padrao: number) {
  const numero = Math.floor(numeroParametro(valor, padrao));

  if (!Number.isFinite(numero) || numero < 1) {
    return padrao;
  }

  return numero;
}

function obterTextoSeguro(valor: unknown) {
  if (typeof valor === "string") {
    return valor.trim();
  }

  if (typeof valor === "number" && Number.isFinite(valor)) {
    return String(valor);
  }

  return "";
}

function obterQuantidadeSeguro(valor: unknown) {
  const numero = Number(valor);

  if (!Number.isFinite(numero) || numero < 1) {
    return 1;
  }

  return Math.floor(numero);
}

function normalizarRotuloIngresso(valor: string, anoColecao: number) {
  const texto = valor.trim();

  if (!texto) {
    return "";
  }

  if (/ingresso/i.test(texto)) {
    return texto;
  }

  const numero = texto.match(/\d+/)?.[0];

  if (numero) {
    return `ingresso ${numero.padStart(2, "0")} ${anoColecao}`;
  }

  return texto;
}

function interpretarIngressosSelecionados(
  valorOriginal: string,
  anoColecao: number,
): IngressoSelecionadoResumo {
  if (!valorOriginal) {
    return {
      rotulos: [],
      quantidadeTotal: 0,
    };
  }

  const rotulos: string[] = [];
  let quantidadeTotal = 0;

  function adicionarItem(nomeItem: unknown, quantidadeItem: unknown) {
    const nome = obterTextoSeguro(nomeItem);
    const quantidade = obterQuantidadeSeguro(quantidadeItem);

    if (!nome) {
      return;
    }

    const rotulo = normalizarRotuloIngresso(nome, anoColecao);

    if (!rotulo) {
      return;
    }

    rotulos.push(`${rotulo} (${quantidade}x)`);
    quantidadeTotal += quantidade;
  }

  try {
    const parsed = JSON.parse(valorOriginal) as unknown;

    if (Array.isArray(parsed)) {
      parsed.forEach((item) => {
        if (typeof item === "string" || typeof item === "number") {
          const texto = obterTextoSeguro(item);
          const matchQuantidade = texto.match(/\((\d+)x\)/i);
          const matchDoisPontos = texto.match(/^(.+):(\d+)$/);

          if (matchQuantidade) {
            const nome = texto.replace(/\s*\(\d+x\)\s*/i, "").trim();
            adicionarItem(nome || texto, matchQuantidade[1]);
            return;
          }

          if (matchDoisPontos) {
            adicionarItem(matchDoisPontos[1], matchDoisPontos[2]);
            return;
          }

          adicionarItem(texto, 1);
          return;
        }

        if (typeof item === "object" && item !== null) {
          const registro = item as Record<string, unknown>;

          const nome =
            registro.nome ||
            registro.titulo ||
            registro.title ||
            registro.label ||
            registro.id ||
            registro.numero ||
            registro.ingresso;

          const quantidade =
            registro.quantidade ||
            registro.qtd ||
            registro.quantity ||
            registro.total ||
            1;

          adicionarItem(nome, quantidade);
        }
      });

      return {
        rotulos,
        quantidadeTotal,
      };
    }

    if (typeof parsed === "object" && parsed !== null) {
      const registro = parsed as Record<string, unknown>;

      Object.entries(registro).forEach(([chave, valor]) => {
        if (typeof valor === "object" && valor !== null) {
          const item = valor as Record<string, unknown>;

          const nome =
            item.nome ||
            item.titulo ||
            item.title ||
            item.label ||
            item.id ||
            chave;

          const quantidade =
            item.quantidade || item.qtd || item.quantity || item.total || 1;

          adicionarItem(nome, quantidade);
          return;
        }

        adicionarItem(chave, valor);
      });

      return {
        rotulos,
        quantidadeTotal,
      };
    }
  } catch {
    const partes = valorOriginal
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    partes.forEach((item) => {
      const matchQuantidade = item.match(/\((\d+)x\)/i);
      const matchDoisPontos = item.match(/^(.+):(\d+)$/);

      if (matchQuantidade) {
        const nome = item.replace(/\s*\(\d+x\)\s*/i, "").trim();
        adicionarItem(nome || item, matchQuantidade[1]);
        return;
      }

      if (matchDoisPontos) {
        adicionarItem(matchDoisPontos[1], matchDoisPontos[2]);
        return;
      }

      adicionarItem(item, 1);
    });

    return {
      rotulos,
      quantidadeTotal,
    };
  }

  return {
    rotulos,
    quantidadeTotal,
  };
}

function salvarPastaColecionadorLocal(dados: {
  cpf: string;
  incluirSextoIngresso: boolean;
  quantidadeIngressos: number;
  nomeIngressoEternizado: string;
  ingressosSelecionados: string;
  ingressoEternizado: boolean;
}) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const chave = `hotdogueres-colecionador-${dados.cpf}`;

    window.localStorage.setItem(
      chave,
      JSON.stringify({
        ...dados,
        atualizadoEm: new Date().toISOString(),
      }),
    );
  } catch {
    // Falha silenciosa: o checkout não depende do armazenamento local.
  }
}

function obterPerfilInicial(
  tipoNormalizado: string,
  perfilParametro: string | null,
): PerfilRanking {
  const perfil = (perfilParametro || tipoNormalizado || "").toLowerCase().trim();

  if (
    perfil === "empresa" ||
    perfil === "pj" ||
    perfil === "pessoa-juridica" ||
    perfil === "pessoa_juridica"
  ) {
    return "empresa";
  }

  return "pessoa-fisica";
}

function obterTipoRanking(
  perfil: PerfilRanking,
  segmento: SegmentoEmpresarial,
): string {
  if (perfil === "pessoa-fisica") {
    return "pessoa-fisica";
  }

  if (segmento === "alimentacao") {
    return "empresa-alimentacao";
  }

  if (segmento === "racao") {
    return "empresa-racao";
  }

  return "empresa";
}

function obterSegmentoPorTipo(tipoNormalizado: string): SegmentoEmpresarial {
  const tipo = tipoNormalizado.toLowerCase();

  if (tipo.includes("aliment") || tipo.includes("comida")) {
    return "alimentacao";
  }

  if (tipo.includes("racao") || tipo.includes("pet") || tipo.includes("animal")) {
    return "racao";
  }

  return "geral";
}

function CadastroPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const modoCadastro =
    searchParams.get("modo") || searchParams.get("origem") || "";
  const tipoUrl =
    searchParams.get("tipo") || "ingresso-solidario-colecionavel";
  const tipoNormalizado = tipoUrl.toLowerCase().replace(/_/g, "-");
  const perfilInicial = obterPerfilInicial(
    tipoNormalizado,
    searchParams.get("perfil"),
  );
  const segmentoInicial = obterSegmentoPorTipo(tipoNormalizado);

  const [perfilRanking, setPerfilRanking] =
    useState<PerfilRanking>(perfilInicial);
  const [segmentoEmpresarial, setSegmentoEmpresarial] =
    useState<SegmentoEmpresarial>(segmentoInicial);

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");

  const [nomeEmpresa, setNomeEmpresa] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [responsavelEmpresa, setResponsavelEmpresa] = useState("");
  const [cidade, setCidade] = useState("");

  const [autorizacaoRanking, setAutorizacaoRanking] = useState(false);
  const [nomeIngressoEternizado, setNomeIngressoEternizado] = useState("");

  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [cadastroSucesso, setCadastroSucesso] = useState(false);

  const tituloParametro = searchParams.get("titulo") || "";
  const produtoParametro = searchParams.get("produto") || "";
  const projetoUrl = searchParams.get("projeto") || "";
  const planoUrl = searchParams.get("plano") || "";
  const eventoId =
    searchParams.get("eventoId") || searchParams.get("evento_id") || "";
  const eventoNome = searchParams.get("evento") || "";
  const municipio = searchParams.get("municipio") || "";
  const anoColecao = inteiroParametro(
    searchParams.get("anoColecao") || searchParams.get("colecaoAno"),
    2026,
  );
  const ingressosSelecionadosOriginal =
    searchParams.get("ingressosSelecionados") || "";

  const ingressosSelecionadosResumo = useMemo(() => {
    return interpretarIngressosSelecionados(
      ingressosSelecionadosOriginal,
      anoColecao,
    );
  }, [anoColecao, ingressosSelecionadosOriginal]);

  const quantidadeParametro = inteiroParametro(searchParams.get("quantidade"), 1);

  const quantidadeIngressosSegura = Math.max(
    quantidadeParametro,
    ingressosSelecionadosResumo.quantidadeTotal || 0,
    1,
  );

  const incluirSextoIngresso =
    booleanoParametro(searchParams.get("sextoIngresso")) ||
    booleanoParametro(searchParams.get("ingressoEternizado"));

  const colecionarIngresso = booleanoParametro(
    searchParams.get("colecionarIngresso"),
  );

  const modoAdminTeste =
    booleanoParametro(searchParams.get("admin")) ||
    booleanoParametro(searchParams.get("teste"));

  const ehRanking =
    modoCadastro.toLowerCase() === "ranking" ||
    modoCadastro.toLowerCase() === "ranking-do-bem" ||
    tipoNormalizado === "ranking" ||
    tipoNormalizado === "ranking-do-bem" ||
    tipoNormalizado === "pessoa-fisica" ||
    tipoNormalizado === "pessoa-juridica" ||
    tipoNormalizado === "empresa" ||
    perfilInicial === "empresa";

  const ehHotDogDay = tipoNormalizado === "hot-dog-day";
  const ehCotaProjetoRevela = tipoNormalizado === "cota-projeto-revela";
  const ehProjetoRevela =
    ehCotaProjetoRevela || tipoNormalizado === "ingresso-projeto-revela";

  const valorUrl = numeroParametro(searchParams.get("valor"), 0);

  const valorParaCheckout = useMemo(() => {
    if (ehHotDogDay) {
      return VALOR_HOT_DOG_DAY;
    }

    if (ehProjetoRevela) {
      return valorUrl > 0 ? valorUrl : 20;
    }

    return VALOR_INGRESSO_COLECIONAVEL;
  }, [ehHotDogDay, ehProjetoRevela, valorUrl]);

  const subtotalIngressos =
    quantidadeIngressosSegura * VALOR_INGRESSO_COLECIONAVEL;

  const valorSexto = incluirSextoIngresso ? VALOR_SEXTO_INGRESSO : 0;

  const totalOriginal = useMemo(() => {
    if (ehHotDogDay) {
      return quantidadeIngressosSegura * VALOR_HOT_DOG_DAY;
    }

    if (ehProjetoRevela) {
      return valorParaCheckout;
    }

    return subtotalIngressos + valorSexto;
  }, [
    ehHotDogDay,
    ehProjetoRevela,
    quantidadeIngressosSegura,
    subtotalIngressos,
    valorParaCheckout,
    valorSexto,
  ]);

  const total = modoAdminTeste ? 1 : totalOriginal;

  const quantidadeTotal = incluirSextoIngresso
    ? quantidadeIngressosSegura + 1
    : quantidadeIngressosSegura;

  const kgAlimentos = quantidadeIngressosSegura + (incluirSextoIngresso ? 3 : 0);

  function voltarParaInicio() {
    router.push("/");
  }

  function voltarParaProjetoRevela() {
    router.push("/projeto-revela");
  }

  function voltarParaRanking() {
    router.push("/ranking-do-bem");
  }

  async function salvarCadastroRanking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (enviando) {
      return;
    }

    setErro("");

    const emailLimpo = email.trim().toLowerCase();
    const telefoneLimpo = limparNumero(telefone);
    const cidadeLimpa = cidade.trim();

    const nomePessoaFisica = nome.trim();
    const nomeEmpresaLimpo = nomeEmpresa.trim();
    const responsavelEmpresaLimpo = responsavelEmpresa.trim();

    if (perfilRanking === "pessoa-fisica") {
      if (nomePessoaFisica.length < 3) {
        setErro("Informe seu nome completo.");
        return;
      }

      if (!validarCPF(cpf)) {
        setErro("Informe um CPF válido.");
        return;
      }
    }

    if (perfilRanking === "empresa") {
      if (nomeEmpresaLimpo.length < 2) {
        setErro("Informe o nome da empresa.");
        return;
      }

      if (!validarCNPJ(cnpj)) {
        setErro("Informe um CNPJ válido.");
        return;
      }

      if (responsavelEmpresaLimpo.length < 3) {
        setErro("Informe o nome do responsável.");
        return;
      }
    }

    if (!validarEmail(emailLimpo)) {
      setErro("Informe um e-mail válido.");
      return;
    }

    if (telefoneLimpo.length < 10) {
      setErro("Informe um telefone/WhatsApp válido.");
      return;
    }

    if (cidadeLimpa.length < 2) {
      setErro("Informe sua cidade/estado.");
      return;
    }

    if (!autorizacaoRanking) {
      setErro("Você precisa autorizar a participação no Ranking do Bem.");
      return;
    }

    setEnviando(true);

    try {
      const nomePublico =
        perfilRanking === "empresa" ? nomeEmpresaLimpo : nomePessoaFisica;

      const nomeResponsavel =
        perfilRanking === "empresa"
          ? responsavelEmpresaLimpo
          : nomePessoaFisica;

      const dataAutorizacaoRanking = new Date().toISOString();
      const tipoRanking = obterTipoRanking(perfilRanking, segmentoEmpresarial);

      const payload = {
        origem: "ranking-do-bem",
        perfil: perfilRanking,
        tipo: tipoRanking,

        nome: nomeResponsavel,
        nomeCompleto: nomeResponsavel,
        nomePublico,

        cpf: perfilRanking === "pessoa-fisica" ? limparNumero(cpf) : "",

        nomeEmpresa: perfilRanking === "empresa" ? nomeEmpresaLimpo : "",
        empresa: perfilRanking === "empresa" ? nomeEmpresaLimpo : "",
        cnpj: perfilRanking === "empresa" ? limparNumero(cnpj) : "",
        responsavelEmpresa:
          perfilRanking === "empresa" ? responsavelEmpresaLimpo : "",

        segmento: perfilRanking === "empresa" ? segmentoEmpresarial : "",

        email: emailLimpo,
        telefone: telefoneLimpo,
        whatsapp: telefoneLimpo,
        cidade: cidadeLimpa,

        autorizacaoRanking: true,
        autorizaRanking: true,
        autorizadoRanking: true,
        autorizaUsoNomeImagem: true,
        autorizacaoImagemNome: true,
        autorizaExibicaoPublica: true,

        dataAutorizacaoRanking,
        origemAutorizacao: "cadastro-ranking-do-bem",
      };

      const resposta = await fetch("/api/ranking/cadastro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      let resultado: {
        ok?: boolean;
        erro?: string;
        error?: string;
        message?: string;
        mensagem?: string;
      } | null = null;

      let respostaTexto = "";

      try {
        resultado = await resposta.clone().json();
      } catch {
        respostaTexto = await resposta.text().catch(() => "");
      }

      const mensagemApi =
        resultado?.erro ||
        resultado?.error ||
        resultado?.message ||
        resultado?.mensagem ||
        respostaTexto.trim();

      if (!resposta.ok || resultado?.ok === false) {
        throw new Error(
          mensagemApi ||
            `A API não concluiu o cadastro (HTTP ${resposta.status}).`,
        );
      }

      setCadastroSucesso(true);
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível concluir o cadastro no Ranking do Bem.",
      );
    } finally {
      setEnviando(false);
    }
  }

  function continuarParaPagamento(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (enviando) {
      return;
    }

    setErro("");

    const nomeLimpo = nome.trim();
    const emailLimpo = email.trim().toLowerCase();
    const telefoneLimpo = limparNumero(telefone);
    const cpfLimpo = limparNumero(cpf);

    if (nomeLimpo.length < 3) {
      setErro("Informe seu nome completo.");
      return;
    }

    if (!validarEmail(emailLimpo)) {
      setErro("Informe um e-mail válido.");
      return;
    }

    if (telefoneLimpo.length < 10) {
      setErro("Informe um telefone/WhatsApp válido.");
      return;
    }

    if (!validarCPF(cpfLimpo)) {
      setErro("Informe um CPF válido.");
      return;
    }

    const nomeParaIngressoEternizado =
      nomeIngressoEternizado.trim() || nomeLimpo;

    const params = new URLSearchParams();

    params.set("tipo", tipoNormalizado);

    params.set("nomeComprador", nomeLimpo);
    params.set("emailComprador", emailLimpo);
    params.set("whatsappComprador", telefoneLimpo);
    params.set("cpfComprador", cpfLimpo);

    params.set("nome", nomeLimpo);
    params.set("email", emailLimpo);
    params.set("telefone", telefoneLimpo);
    params.set("whatsapp", telefoneLimpo);
    params.set("cpf", cpfLimpo);

    params.set("quantidade", String(quantidadeIngressosSegura));
    params.set("quantidadeTotal", String(quantidadeTotal));
    params.set("ingressos", String(quantidadeIngressosSegura));
    params.set("valor", String(total));
    params.set("total", String(total));
    params.set("kgAlimentos", String(kgAlimentos));

    if (tituloParametro) {
      params.set("titulo", tituloParametro);
    }

    if (produtoParametro) {
      params.set("produto", produtoParametro);
    }

    if (eventoId) {
      params.set("eventoId", eventoId);
      params.set("evento_id", eventoId);
    }

    if (eventoNome) {
      params.set("evento", eventoNome);
    }

    if (municipio) {
      params.set("municipio", municipio);
    }

    if (projetoUrl) {
      params.set("projeto", projetoUrl);
    }

    if (planoUrl) {
      params.set("plano", planoUrl);
    }

    if (!ehHotDogDay && !ehProjetoRevela) {
      params.set("anoColecao", String(anoColecao));
      params.set("colecaoAno", String(anoColecao));
      params.set("colecionarIngresso", String(colecionarIngresso));

      if (ingressosSelecionadosOriginal) {
        params.set("ingressosSelecionados", ingressosSelecionadosOriginal);
      }

      if (incluirSextoIngresso) {
        params.set("sextoIngresso", "true");
        params.set("ingressoEternizado", "true");
        params.set("nomeIngressoEternizado", nomeParaIngressoEternizado);
      }

      salvarPastaColecionadorLocal({
        cpf: cpfLimpo,
        incluirSextoIngresso,
        quantidadeIngressos: quantidadeIngressosSegura,
        nomeIngressoEternizado: nomeParaIngressoEternizado,
        ingressosSelecionados: ingressosSelecionadosOriginal,
        ingressoEternizado: incluirSextoIngresso,
      });
    }

    if (modoAdminTeste) {
      params.set("admin", "true");
      params.set("teste", "true");
    }

    window.location.href = `/checkout/ingressos?${params.toString()}`;
  }

  if (ehRanking && cadastroSucesso) {
    return (
      <main className="min-h-screen bg-[#fff7e8] px-4 py-8 text-gray-950">
        <section className="mx-auto max-w-2xl">
          <div className="rounded-[2rem] bg-white p-8 text-center shadow-xl">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <svg
                className="h-10 w-10 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h1 className="mt-6 text-3xl font-black text-gray-900 md:text-4xl">
              Cadastro realizado!
            </h1>

            <p className="mt-4 text-lg text-gray-700">
              Você agora faz parte do <strong>Ranking do Bem</strong>. Sua
              pontuação solidária será atualizada conforme suas participações,
              compras e campanhas confirmadas.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => router.push("/ranking-do-bem")}
                className="w-full rounded-full bg-red-600 px-6 py-4 text-lg font-black text-white shadow-lg transition hover:bg-red-700"
              >
                Ver Ranking do Bem
              </button>

              <button
                type="button"
                onClick={() => router.push("/")}
                className="w-full rounded-full bg-gray-100 px-6 py-4 text-lg font-black text-gray-700 transition hover:bg-gray-200"
              >
                Voltar ao início
              </button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (ehRanking) {
    return (
      <main className="min-h-screen bg-[#fff7e8] px-4 py-8 text-gray-950">
        <section className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-[2rem] bg-white p-8 shadow-xl">
            <button
              type="button"
              onClick={voltarParaRanking}
              className="rounded-full bg-gray-100 px-4 py-2 text-sm font-black text-gray-700 hover:bg-gray-200"
            >
              Voltar
            </button>

            <p className="mt-6 inline-flex rounded-full bg-yellow-400 px-4 py-2 text-sm font-black uppercase tracking-wide text-gray-950">
              Ranking do Bem
            </p>

            <h1 className="mt-6 text-4xl font-black leading-tight text-gray-900 md:text-5xl">
              Entre para o Ranking do Bem
            </h1>

            <p className="mt-4 max-w-2xl text-lg text-gray-700">
              Preencha seus dados para participar do Ranking do Bem como{" "}
              <strong>
                {perfilRanking === "empresa" ? "empresa" : "pessoa física"}
              </strong>
              .
            </p>

            <div className="mt-6 rounded-3xl border border-yellow-200 bg-yellow-50 p-5">
              <p className="text-sm font-black uppercase tracking-wide text-yellow-700">
                Autorização importante
              </p>

              <p className="mt-2 text-sm font-bold leading-relaxed text-gray-700">
                Ao participar do Ranking do Bem, você autoriza a Hot Dogueres a
                exibir seu nome, nome da empresa, cidade e pontuação solidária
                nas páginas públicas do ranking, conforme sua participação nas
                ações, compras e campanhas confirmadas.
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPerfilRanking("pessoa-fisica")}
                className={`rounded-full px-5 py-3 text-sm font-black uppercase tracking-wide transition ${
                  perfilRanking === "pessoa-fisica"
                    ? "bg-red-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Pessoa física
              </button>

              <button
                type="button"
                onClick={() => setPerfilRanking("empresa")}
                className={`rounded-full px-5 py-3 text-sm font-black uppercase tracking-wide transition ${
                  perfilRanking === "empresa"
                    ? "bg-gray-950 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Empresa
              </button>
            </div>

            <form onSubmit={salvarCadastroRanking} className="mt-8 space-y-5">
              {perfilRanking === "pessoa-fisica" ? (
                <>
                  <div>
                    <label
                      htmlFor="ranking-nome"
                      className="text-sm font-black uppercase tracking-wide text-gray-600"
                    >
                      Nome completo
                    </label>
                    <input
                      id="ranking-nome"
                      type="text"
                      value={nome}
                      onChange={(event) => setNome(event.target.value)}
                      placeholder="Digite seu nome completo"
                      className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ranking-cpf"
                      className="text-sm font-black uppercase tracking-wide text-gray-600"
                    >
                      CPF
                    </label>
                    <input
                      id="ranking-cpf"
                      type="text"
                      value={cpf}
                      onChange={(event) =>
                        setCpf(formatarCpf(event.target.value))
                      }
                      placeholder="000.000.000-00"
                      className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none focus:border-red-500"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label
                      htmlFor="ranking-empresa"
                      className="text-sm font-black uppercase tracking-wide text-gray-600"
                    >
                      Nome da empresa
                    </label>
                    <input
                      id="ranking-empresa"
                      type="text"
                      value={nomeEmpresa}
                      onChange={(event) => setNomeEmpresa(event.target.value)}
                      placeholder="Digite o nome da empresa"
                      className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ranking-cnpj"
                      className="text-sm font-black uppercase tracking-wide text-gray-600"
                    >
                      CNPJ
                    </label>
                    <input
                      id="ranking-cnpj"
                      type="text"
                      value={cnpj}
                      onChange={(event) =>
                        setCnpj(formatarCnpj(event.target.value))
                      }
                      placeholder="00.000.000/0000-00"
                      className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ranking-responsavel"
                      className="text-sm font-black uppercase tracking-wide text-gray-600"
                    >
                      Responsável
                    </label>
                    <input
                      id="ranking-responsavel"
                      type="text"
                      value={responsavelEmpresa}
                      onChange={(event) =>
                        setResponsavelEmpresa(event.target.value)
                      }
                      placeholder="Nome do responsável"
                      className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ranking-segmento"
                      className="text-sm font-black uppercase tracking-wide text-gray-600"
                    >
                      Segmento da empresa
                    </label>

                    <select
                      id="ranking-segmento"
                      value={segmentoEmpresarial}
                      onChange={(event) =>
                        setSegmentoEmpresarial(
                          event.target.value as SegmentoEmpresarial,
                        )
                      }
                      className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-gray-900 outline-none focus:border-red-500"
                    >
                      <option value="geral">Geral / Outros</option>
                      <option value="alimentacao">Alimentação</option>
                      <option value="racao">Ração / Pet</option>
                    </select>

                    <p className="mt-2 text-sm font-bold text-gray-500">
                      Esse segmento define em qual categoria a empresa aparece
                      no Ranking do Bem.
                    </p>
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor="ranking-email"
                  className="text-sm font-black uppercase tracking-wide text-gray-600"
                >
                  E-mail
                </label>
                <input
                  id="ranking-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="seuemail@exemplo.com"
                  className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="ranking-telefone"
                  className="text-sm font-black uppercase tracking-wide text-gray-600"
                >
                  Telefone / WhatsApp
                </label>
                <input
                  id="ranking-telefone"
                  type="tel"
                  value={telefone}
                  onChange={(event) =>
                    setTelefone(formatarTelefone(event.target.value))
                  }
                  placeholder="(79) 99999-9999"
                  className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="ranking-cidade"
                  className="text-sm font-black uppercase tracking-wide text-gray-600"
                >
                  Cidade / Estado
                </label>
                <input
                  id="ranking-cidade"
                  type="text"
                  value={cidade}
                  onChange={(event) => setCidade(event.target.value)}
                  placeholder="Aracaju/SE"
                  className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none focus:border-red-500"
                />
              </div>

              <label className="flex cursor-pointer gap-3 rounded-3xl border border-yellow-200 bg-yellow-50 p-4">
                <input
                  type="checkbox"
                  checked={autorizacaoRanking}
                  onChange={(event) =>
                    setAutorizacaoRanking(event.target.checked)
                  }
                  className="mt-1 h-5 w-5 accent-red-600"
                />

                <span className="text-sm font-bold leading-relaxed text-gray-700">
                  Autorizo minha participação no Ranking do Bem e a exibição dos
                  dados públicos do ranking, como nome, empresa, cidade e
                  pontuação solidária.
                </span>
              </label>

              {erro && (
                <div className="rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-600">
                  {erro}
                </div>
              )}

              <button
                type="submit"
                disabled={enviando}
                className="w-full rounded-full bg-red-600 px-6 py-4 text-lg font-black text-white shadow-lg transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                {enviando ? "Cadastrando..." : "Cadastrar no Ranking do Bem"}
              </button>
            </form>
          </div>

          <aside className="rounded-[2rem] bg-white p-8 shadow-xl">
            <p className="text-sm font-black uppercase tracking-wide text-red-600">
              Como funciona
            </p>

            <h2 className="mt-2 text-3xl font-black text-gray-900">
              Pontuação solidária
            </h2>

            <div className="mt-8 space-y-4 rounded-3xl bg-gray-50 p-5">
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-black text-gray-950">
                  Compras aprovadas
                </p>
                <p className="mt-1 text-sm font-bold text-gray-600">
                  Ingressos, camisas, livros e kits solidários geram pontos.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-black text-gray-950">
                  Voluntariado
                </p>
                <p className="mt-1 text-sm font-bold text-gray-600">
                  Participações confirmadas em ações sociais também pontuam.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-black text-gray-950">
                  Empresas parceiras
                </p>
                <p className="mt-1 text-sm font-bold text-gray-600">
                  Patrocínios, cotas e permutas entram no Ranking do Bem.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-3xl bg-yellow-50 p-5">
              <p className="text-sm font-black uppercase tracking-wide text-yellow-700">
                Cadastro separado da página oficial
              </p>

              <p className="mt-2 text-sm text-gray-700">
                Esta página serve apenas para cadastrar participantes. A página
                completa com apresentação, listas, pontos e colocações continua
                sendo a página oficial do Ranking do Bem.
              </p>
            </div>
          </aside>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#dff6ff] px-4 py-8">
      <section className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-[2rem] bg-white p-8 shadow-xl">
          <button
            type="button"
            onClick={ehProjetoRevela ? voltarParaProjetoRevela : voltarParaInicio}
            className="rounded-full bg-gray-100 px-4 py-2 text-sm font-black text-gray-700 hover:bg-gray-200"
          >
            Voltar
          </button>

          <p className="mt-6 inline-flex rounded-full bg-red-100 px-4 py-2 text-sm font-black uppercase tracking-wide text-red-600">
            Cadastro do comprador
          </p>

          {modoAdminTeste && (
            <p className="mt-4 inline-flex rounded-full bg-yellow-100 px-4 py-2 text-sm font-black uppercase tracking-wide text-yellow-700">
              Modo teste admin ativo
            </p>
          )}

          <h1 className="mt-6 text-4xl font-black leading-tight text-gray-900 md:text-5xl">
            Finalize seus dados
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-gray-700">
            Preencha as informações abaixo para continuar para o pagamento do{" "}
            <strong>
              {ehCotaProjetoRevela
                ? planoUrl || "Cota do Projeto Revela"
                : ehProjetoRevela
                  ? "Ingresso Projeto Hot Dogueres Revela"
                  : ehHotDogDay
                    ? "Hot Dog Day"
                    : `Ingresso Solidário Colecionável ${anoColecao}`}
            </strong>
            .
          </p>

          <form onSubmit={continuarParaPagamento} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="compra-nome"
                className="text-sm font-black uppercase tracking-wide text-gray-600"
              >
                Nome completo
              </label>
              <input
                id="compra-nome"
                type="text"
                value={nome}
                onChange={(event) => setNome(event.target.value)}
                placeholder="Digite seu nome completo"
                className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label
                htmlFor="compra-email"
                className="text-sm font-black uppercase tracking-wide text-gray-600"
              >
                E-mail
              </label>
              <input
                id="compra-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="seuemail@exemplo.com"
                className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label
                htmlFor="compra-telefone"
                className="text-sm font-black uppercase tracking-wide text-gray-600"
              >
                Telefone / WhatsApp
              </label>
              <input
                id="compra-telefone"
                type="tel"
                value={telefone}
                onChange={(event) =>
                  setTelefone(formatarTelefone(event.target.value))
                }
                placeholder="(79) 99999-9999"
                className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label
                htmlFor="compra-cpf"
                className="text-sm font-black uppercase tracking-wide text-gray-600"
              >
                CPF
              </label>
              <input
                id="compra-cpf"
                type="text"
                value={cpf}
                onChange={(event) => setCpf(formatarCpf(event.target.value))}
                placeholder="000.000.000-00"
                className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none focus:border-red-500"
              />
              <p className="mt-2 text-sm text-gray-500">
                O CPF será usado para validar a compra e evitar duplicidade.
              </p>
            </div>

            {!ehHotDogDay && !ehProjetoRevela && incluirSextoIngresso && (
              <div>
                <label
                  htmlFor="compra-eternizado"
                  className="text-sm font-black uppercase tracking-wide text-gray-600"
                >
                  Nome para o Ingresso Eternizado
                </label>

                <input
                  id="compra-eternizado"
                  type="text"
                  value={nomeIngressoEternizado}
                  onChange={(event) =>
                    setNomeIngressoEternizado(event.target.value)
                  }
                  placeholder="Digite o nome que aparecerá no ingresso especial"
                  className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none focus:border-red-500"
                />

                <p className="mt-2 text-sm text-gray-500">
                  Se ficar em branco, usaremos o nome completo informado acima.
                </p>
              </div>
            )}

            {erro && (
              <div className="rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-600">
                {erro}
              </div>
            )}

            <button
              type="submit"
              disabled={enviando}
              className="w-full rounded-full bg-red-600 px-6 py-4 text-lg font-black text-white shadow-lg transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {enviando ? "Continuando..." : "Continuar para pagamento"}
            </button>
          </form>
        </div>

        <aside className="rounded-[2rem] bg-white p-8 shadow-xl">
          <p className="text-sm font-black uppercase tracking-wide text-red-600">
            Resumo da compra
          </p>

          <h2 className="mt-2 text-3xl font-black text-gray-900">
            {ehCotaProjetoRevela
              ? planoUrl || "Cota mensal"
              : ehProjetoRevela
                ? "Ingresso comemorativo"
                : ehHotDogDay
                  ? "Seu pedido"
                  : `Seus ingressos ${anoColecao}`}
          </h2>

          <div className="mt-8 space-y-4 rounded-3xl bg-gray-50 p-5">
            {ehProjetoRevela ? (
              <>
                <div className="flex justify-between text-gray-700">
                  <span>Produto</span>
                  <strong className="text-right">
                    {ehCotaProjetoRevela
                      ? `Cota ${planoUrl || "Projeto Revela"}`
                      : "Ingresso Projeto Hot Dogueres Revela"}
                  </strong>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Projeto</span>
                  <strong className="text-right">
                    {projetoUrl || "Hot Dogueres Revela"}
                  </strong>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Quantidade</span>
                  <strong>1</strong>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Valor</span>
                  <strong>{formatarMoeda(valorParaCheckout)}</strong>
                </div>
              </>
            ) : ehHotDogDay ? (
              <>
                <div className="flex justify-between text-gray-700">
                  <span>Produto</span>
                  <strong>Hot Dog Day</strong>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Quantidade</span>
                  <strong>{quantidadeIngressosSegura}</strong>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Valor original</span>
                  <strong>{formatarMoeda(totalOriginal)}</strong>
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-between text-gray-700">
                  <span>Coleção</span>
                  <strong>{anoColecao}</strong>
                </div>

                {ingressosSelecionadosResumo.rotulos.length > 0 && (
                  <div className="flex justify-between gap-4 text-gray-700">
                    <span>Modelos escolhidos</span>
                    <strong className="max-w-[260px] text-right">
                      {ingressosSelecionadosResumo.rotulos.join(", ")}
                    </strong>
                  </div>
                )}

                <div className="flex justify-between text-gray-700">
                  <span>Ingressos comuns</span>
                  <strong>{quantidadeIngressosSegura}</strong>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Valor unitário</span>
                  <strong>{formatarMoeda(VALOR_INGRESSO_COLECIONAVEL)}</strong>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Subtotal comuns</span>
                  <strong>{formatarMoeda(subtotalIngressos)}</strong>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-gray-700">
                    <span>6º especial</span>
                    <strong>{incluirSextoIngresso ? "Sim" : "Não"}</strong>
                  </div>

                  {incluirSextoIngresso && (
                    <div className="mt-3 flex justify-between text-gray-700">
                      <span>Valor do 6º especial</span>
                      <strong>{formatarMoeda(VALOR_SEXTO_INGRESSO)}</strong>
                    </div>
                  )}

                  {incluirSextoIngresso && (
                    <div className="mt-3 flex justify-between text-gray-700">
                      <span>Impacto do 6º</span>
                      <strong>3 kg</strong>
                    </div>
                  )}
                </div>
              </>
            )}

            <div className="flex justify-between border-t border-gray-200 pt-4 text-gray-700">
              <span>
                {ehHotDogDay ? "Quantidade total" : "Total de ingressos"}
              </span>
              <strong>{quantidadeTotal}</strong>
            </div>

            {!ehHotDogDay && !ehProjetoRevela && (
              <div className="flex justify-between text-gray-700">
                <span>Doação abatida</span>
                <strong>{kgAlimentos} kg</strong>
              </div>
            )}

            {modoAdminTeste && (
              <div className="flex justify-between rounded-2xl bg-yellow-100 p-3 text-yellow-800">
                <span className="font-black">Teste admin</span>
                <strong>{formatarMoeda(total)}</strong>
              </div>
            )}

            <div className="flex justify-between border-t border-gray-200 pt-4 text-xl">
              <span className="font-black text-gray-900">Total</span>
              <span className="font-black text-red-600">
                {formatarMoeda(total)}
              </span>
            </div>
          </div>

          <div className="mt-6 rounded-3xl bg-yellow-50 p-5">
            <p className="text-sm font-black uppercase tracking-wide text-yellow-700">
              Atenção
            </p>

            <p className="mt-2 text-sm text-gray-700">
              {ehProjetoRevela
                ? "O valor arrecadado será destinado ao Projeto Hot Dogueres Revela, separado das metas de alimentos e proteção animal."
                : "Nesta etapa fazemos a validação básica do CPF. Depois, o checkout conclui a compra com os dados informados."}
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default function CadastroPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#dff6ff] px-4">
          <div className="rounded-3xl bg-white p-8 text-center shadow-xl">
            <p className="text-lg font-black text-gray-900">
              Carregando cadastro...
            </p>
          </div>
        </main>
      }
    >
      <CadastroPageContent />
    </Suspense>
  );
}
