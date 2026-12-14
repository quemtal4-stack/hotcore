"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

const VALOR_INGRESSO_COLECIONAVEL = 20;
const VALOR_SEXTO_INGRESSO = 80;
const VALOR_HOT_DOG_DAY = 20;
const MIN_INGRESSOS = 1;
const QUANTIDADE_PARA_LIBERAR_SEXTO = 5;
const ANO_COLECAO_PADRAO = 2027;
const ANOS_COLECAO_SUPORTADOS = [2027, 2028] as const;

const TEXTO_AUTORIZACAO_RANKING =
  "Autorizo o Ecossistema Hot Dogueres a utilizar meu nome, imagem, identificação pública, empresa, posição no ranking, registros de participação, fotos e vídeos relacionados ao Ranking do Bem, eventos, ações sociais, divulgações institucionais, materiais digitais, impressos, redes sociais, site oficial e cerimônias de reconhecimento. Estou ciente de que os primeiros colocados poderão ser divulgados publicamente e chamados ao palco em eventos oficiais de premiação ou reconhecimento.";

const STORAGE_KEYS = {
  cadastro: "hotdogueres_cadastro",
  colecao: (cpf: string) => `hotdogueres_colecao_${limparNumero(cpf)}`,
};

type TipoCompra =
  | "ingresso-solidario-colecionavel"
  | "hot-dog-day"
  | "ingresso-projeto-revela"
  | "cota-projeto-revela";

type PerfilRanking = "pessoa-fisica" | "empresa";
type ModoCadastro = "home" | "compra" | "ranking";

type IngressoColecaoModelo = {
  numero?: number;
  id: string;
  titulo: string;
  descricao: string;
  imagem: string;
  tag: string;
  especial?: boolean;
  colecaoAno?: number;
};

type IngressoColecaoLocal = IngressoColecaoModelo & {
  quantidade: number;
  status: "pendente";
  nomeEternizado?: string;
  nome_eternizado?: string;
};

type ResultadoApi = {
  ok?: boolean;
  erro?: string;
  error?: string;
  message?: string;
  mensagem?: string;
};

function limparNumero(valor: string) {
  return String(valor || "").replace(/\D/g, "");
}

function normalizarAnoColecao(valor?: string | null) {
  const ano = Number(valor);

  if (ANOS_COLECAO_SUPORTADOS.includes(ano as 2027 | 2028)) {
    return ano;
  }

  return ANO_COLECAO_PADRAO;
}

function criarMapaIngressosColecao(anoColecao: number): IngressoColecaoModelo[] {
  return [
    {
      numero: 1,
      id: `fundador-${anoColecao}`,
      titulo: "Fundador",
      descricao:
        "Ingresso especial para quem entra na história desde o começo do Hot Dogueres Solidário.",
      imagem: `/ingressos/${anoColecao}/ingresso-01-${anoColecao}.png`,
      tag: `Ingresso #1 • Coleção ${anoColecao}`,
      colecaoAno: anoColecao,
    },
    {
      numero: 2,
      id: `gigante-solidario-${anoColecao}`,
      titulo: "Gigante Solidário",
      descricao:
        "Um ingresso criado para representar a força da solidariedade em torno do hot dog gigante.",
      imagem: `/ingressos/${anoColecao}/ingresso-02-${anoColecao}.png`,
      tag: `Ingresso #2 • Coleção ${anoColecao}`,
      colecaoAno: anoColecao,
    },
    {
      numero: 3,
      id: `raizes-do-futuro-${anoColecao}`,
      titulo: "Raízes do Futuro",
      descricao:
        "Ingresso ligado ao futuro, ao meio ambiente e às ações que plantam esperança para as próximas gerações.",
      imagem: `/ingressos/${anoColecao}/ingresso-03-${anoColecao}.png`,
      tag: `Ingresso #3 • Coleção ${anoColecao}`,
      colecaoAno: anoColecao,
    },
    {
      numero: 4,
      id: `amigos-de-pata-${anoColecao}`,
      titulo: "Amigos de Pata",
      descricao:
        "Ingresso dedicado ao cuidado, proteção e apoio aos animais que precisam de ajuda.",
      imagem: `/ingressos/${anoColecao}/ingresso-04-${anoColecao}.png`,
      tag: `Ingresso #4 • Coleção ${anoColecao}`,
      colecaoAno: anoColecao,
    },
    {
      numero: 5,
      id: `sua-fome-ajuda-a-quem-precisa-${anoColecao}`,
      titulo: "Sua Fome Ajuda a Quem Precisa",
      descricao:
        "Cada participação fortalece uma corrente de alimento, dignidade e apoio a quem mais precisa.",
      imagem: `/ingressos/${anoColecao}/ingresso-05-${anoColecao}.png`,
      tag: `Ingresso #5 • Coleção ${anoColecao}`,
      colecaoAno: anoColecao,
    },
  ];
}

function criarIngressoEternizado(anoColecao: number): IngressoColecaoModelo {
  return {
    numero: 6,
    id: `eternizados-${anoColecao}`,
    titulo: `Eternizados ${anoColecao}`,
    descricao:
      "Ingresso especial para quem desbloqueia a peça mais exclusiva da coleção.",
    imagem: `/ingressos/${anoColecao}/ingresso-eternizados-${anoColecao}.png`,
    tag: `Ingresso especial • Coleção ${anoColecao}`,
    especial: true,
    colecaoAno: anoColecao,
  };
}

function formatarCpf(valor: string) {
  const numeros = limparNumero(valor).slice(0, 11);

  return numeros
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1-$2");
}

function formatarCnpj(valor: string) {
  const numeros = limparNumero(valor).slice(0, 14);

  return numeros
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

function formatarTelefone(valor: string) {
  const numeros = limparNumero(valor).slice(0, 11);

  if (numeros.length <= 10) {
    return numeros
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }

  return numeros
    .replace(/^(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

function formatarMoeda(valor: number) {
  const valorSeguro = Number.isFinite(valor) ? valor : 0;

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valorSeguro);
}

function validarCpf(cpf: string) {
  const numeros = limparNumero(cpf);

  if (numeros.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(numeros)) return false;

  let soma = 0;

  for (let i = 0; i < 9; i++) {
    soma += Number(numeros[i]) * (10 - i);
  }

  let primeiroDigito = 11 - (soma % 11);
  if (primeiroDigito >= 10) primeiroDigito = 0;

  if (primeiroDigito !== Number(numeros[9])) return false;

  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += Number(numeros[i]) * (11 - i);
  }

  let segundoDigito = 11 - (soma % 11);
  if (segundoDigito >= 10) segundoDigito = 0;

  return segundoDigito === Number(numeros[10]);
}

function validarCnpj(cnpj: string) {
  const numeros = limparNumero(cnpj);

  if (numeros.length !== 14) return false;
  if (/^(\d)\1{13}$/.test(numeros)) return false;

  const calcularDigito = (base: string, pesos: number[]) => {
    const soma = base
      .split("")
      .reduce((total, numero, index) => total + Number(numero) * pesos[index], 0);

    const resto = soma % 11;

    return resto < 2 ? 0 : 11 - resto;
  };

  const primeiroDigito = calcularDigito(numeros.slice(0, 12), [
    5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2,
  ]);

  const segundoDigito = calcularDigito(numeros.slice(0, 13), [
    6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2,
  ]);

  return (
    primeiroDigito === Number(numeros[12]) &&
    segundoDigito === Number(numeros[13])
  );
}

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validarTelefone(telefone: string) {
  const numeros = limparNumero(telefone);

  return numeros.length >= 10 && numeros.length <= 11;
}

async function lerRespostaJsonSegura(resposta: Response): Promise<ResultadoApi | null> {
  try {
    return (await resposta.json()) as ResultadoApi;
  } catch {
    return null;
  }
}

function normalizarQuantidadeIngressos(valor: string | number | null) {
  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return MIN_INGRESSOS;
  }

  const inteiro = Math.floor(numero);

  return Math.max(inteiro, MIN_INGRESSOS);
}

function parametroAtivo(params: URLSearchParams, nomes: string[]) {
  return nomes.some((nome) => {
    const valor = params.get(nome)?.toLowerCase();

    return (
      valor === "sim" ||
      valor === "true" ||
      valor === "1" ||
      valor === "yes"
    );
  });
}

function calcularKgAlimentos(
  ehHotDogDay: boolean,
  ingressosNormais: number,
  incluirSextoIngresso: boolean,
) {
  if (ehHotDogDay) {
    return 0;
  }

  return ingressosNormais + (incluirSextoIngresso ? 3 : 0);
}

function chaveColecaoPorCpf(cpf: string) {
  return STORAGE_KEYS.colecao(cpf);
}

function montarColecaoPorParametro(
  ingressosSelecionados: string | null,
  mapaIngressosColecao: IngressoColecaoModelo[],
  ingressoEternizado: IngressoColecaoModelo,
): IngressoColecaoLocal[] {
  if (!ingressosSelecionados) {
    return [];
  }

  const colecao: IngressoColecaoLocal[] = [];

  for (const item of ingressosSelecionados.split(",")) {
    const [numeroTexto, quantidadeTexto] = item.split(":");
    const numero = Number(numeroTexto);
    const quantidade = Number(quantidadeTexto);

    const ingresso =
      numero === ingressoEternizado.numero
        ? ingressoEternizado
        : mapaIngressosColecao.find((modelo) => modelo.numero === numero);

    if (!ingresso || !Number.isFinite(quantidade) || quantidade <= 0) {
      continue;
    }

    colecao.push({
      ...ingresso,
      quantidade: Math.floor(quantidade),
      status: "pendente",
    });
  }

  return colecao;
}

function montarColecaoPadrao(
  quantidadeIngressos: number,
  mapaIngressosColecao: IngressoColecaoModelo[],
) {
  const quantidadeSegura = normalizarQuantidadeIngressos(quantidadeIngressos);
  const colecao: IngressoColecaoLocal[] = [];
  let quantidadeRestante = quantidadeSegura;

  for (const ingresso of mapaIngressosColecao) {
    if (quantidadeRestante <= 0) {
      break;
    }

    colecao.push({
      ...ingresso,
      quantidade: 1,
      status: "pendente",
    });

    quantidadeRestante -= 1;
  }

  if (quantidadeRestante > 0 && colecao[0]) {
    colecao[0].quantidade += quantidadeRestante;
  }

  return colecao;
}

function salvarPastaColecionadorLocal({
  cpf,
  incluirSextoIngresso,
  quantidadeIngressos,
  nomeIngressoEternizado,
  mapaIngressosColecao,
  ingressoEternizado,
}: {
  cpf: string;
  incluirSextoIngresso: boolean;
  quantidadeIngressos: number;
  nomeIngressoEternizado: string;
  mapaIngressosColecao: IngressoColecaoModelo[];
  ingressoEternizado: IngressoColecaoModelo;
}) {
  const chave = chaveColecaoPorCpf(cpf);

  const params = new URLSearchParams(window.location.search);
  const ingressosSelecionados = params.get("ingressosSelecionados");

  let colecao = montarColecaoPorParametro(
    ingressosSelecionados,
    mapaIngressosColecao,
    ingressoEternizado,
  );

  if (colecao.length === 0) {
    colecao = montarColecaoPadrao(quantidadeIngressos, mapaIngressosColecao);
  }

  if (incluirSextoIngresso) {
    const jaTemSexto = colecao.some(
      (ingresso) => ingresso.numero === ingressoEternizado.numero,
    );

    if (!jaTemSexto) {
      colecao.push({
        ...ingressoEternizado,
        quantidade: 1,
        status: "pendente",
        nomeEternizado: nomeIngressoEternizado,
        nome_eternizado: nomeIngressoEternizado,
      });
    }
  }

  localStorage.setItem(chave, JSON.stringify(colecao));
}

function obterResumoIngressosSelecionados(
  ingressosSelecionados: string | null,
  mapaIngressosColecao: IngressoColecaoModelo[],
  ingressoEternizado: IngressoColecaoModelo,
) {
  const colecao = montarColecaoPorParametro(
    ingressosSelecionados,
    mapaIngressosColecao,
    ingressoEternizado,
  );

  return colecao.map((ingresso) => `${ingresso.titulo} (${ingresso.quantidade}x)`);
}

export default function CadastroPage() {
  const [carregouParametros, setCarregouParametros] = useState(false);
  const [enviando, setEnviando] = useState(false);

 const [modoCadastro, setModoCadastro] = useState<ModoCadastro>("home");
  const [perfilRanking, setPerfilRanking] =
    useState<PerfilRanking>("pessoa-fisica");

  const [anoColecao, setAnoColecao] = useState(ANO_COLECAO_PADRAO);
  const [quantidadeIngressos, setQuantidadeIngressos] = useState(1);
  const [incluirSextoIngresso, setIncluirSextoIngresso] = useState(false);
  const [ingressosSelecionadosParametro, setIngressosSelecionadosParametro] =
    useState<string | null>(null);

  const [tipoCompra, setTipoCompra] = useState<TipoCompra>(
    "ingresso-solidario-colecionavel",
  );

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");

  const [nomeEmpresa, setNomeEmpresa] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [responsavelEmpresa, setResponsavelEmpresa] = useState("");
  const [cidade, setCidade] = useState("Aracaju/SE");

  const [erro, setErro] = useState("");
  const [nomeIngressoEternizado, setNomeIngressoEternizado] = useState("");

  const [modoAdminTeste, setModoAdminTeste] = useState(false);
  const [valorAdminTeste, setValorAdminTeste] = useState<number | null>(null);

  const [valorUrl, setValorUrl] = useState<number | null>(null);
  const [projetoUrl, setProjetoUrl] = useState<string | null>(null);
  const [planoUrl, setPlanoUrl] = useState<string | null>(null);

  const [autorizaUsoNomeImagem, setAutorizaUsoNomeImagem] = useState(false);

  const mapaIngressosColecao = useMemo(() => {
    return criarMapaIngressosColecao(anoColecao);
  }, [anoColecao]);

  const ingressoEternizado = useMemo(() => {
    return criarIngressoEternizado(anoColecao);
  }, [anoColecao]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const anoColecaoParametro = normalizarAnoColecao(
      params.get("anoColecao") || params.get("colecaoAno") || params.get("ano"),
    );

    setAnoColecao(anoColecaoParametro);

    const tipoParam = params.get("tipo");
    const perfilParam = params.get("perfil");

    const ehCadastroRanking =
      tipoParam === "ranking-do-bem" ||
      params.get("modo") === "ranking" ||
      params.get("origem") === "ranking-do-bem" ||
      params.get("ranking") === "true";

    if (ehCadastroRanking) {
      setModoCadastro("ranking");
      setPerfilRanking(perfilParam === "empresa" ? "empresa" : "pessoa-fisica");
      setCarregouParametros(true);
      return;
    }
const temParametrosDeCompra = Boolean(
      tipoParam ||
        params.get("produto") ||
        params.get("valor") ||
        params.get("ingressos") ||
        params.get("quantidade") ||
        params.get("quantidadeIngressos") ||
        params.get("qtd") ||
        params.get("quantidadeTotal") ||
        params.get("projeto") ||
        params.get("plano") ||
        params.get("evento") ||
        params.get("eventoId") ||
        params.get("ingressosSelecionados"),
    );

    if (!temParametrosDeCompra) {
      setModoCadastro("home");
      setCarregouParametros(true);
      return;
    }
    const adminAtivo =
      params.get("admin") === "true" || params.get("teste") === "true";

    const valorParam = Number(params.get("valor"));

    setModoAdminTeste(adminAtivo);

    if (adminAtivo && Number.isFinite(valorParam) && valorParam > 0) {
      setValorAdminTeste(valorParam);
    }

    if (Number.isFinite(valorParam) && valorParam > 0) {
      setValorUrl(valorParam);
    }

    setProjetoUrl(params.get("projeto"));
    setPlanoUrl(params.get("plano"));

    const ehCotaProjetoRevela = tipoParam === "cota-projeto-revela";
    const ehIngressoProjetoRevela = tipoParam === "ingresso-projeto-revela";

    if (ehCotaProjetoRevela || ehIngressoProjetoRevela) {
      setTipoCompra(
        ehCotaProjetoRevela
          ? "cota-projeto-revela"
          : "ingresso-projeto-revela",
      );
      setQuantidadeIngressos(1);
      setIncluirSextoIngresso(false);
      setIngressosSelecionadosParametro(null);
      setCarregouParametros(true);
      return;
    }

    const ehHotDogDayParametro =
      params.get("produto") === "hot-dog-day" ||
      tipoParam === "hot-dog-day" ||
      params.get("titulo")?.toLowerCase().includes("hot dog day");

    if (ehHotDogDayParametro) {
      const quantidadeParam =
        params.get("quantidade") || params.get("ingressos") || "1";

      const quantidadeCorrigida = normalizarQuantidadeIngressos(
        quantidadeParam,
      );

      setTipoCompra("hot-dog-day");
      setQuantidadeIngressos(quantidadeCorrigida);
      setIncluirSextoIngresso(false);
      setIngressosSelecionadosParametro(null);
      setCarregouParametros(true);
      return;
    }

    const quantidadeParam =
      params.get("ingressos") ||
      params.get("quantidade") ||
      params.get("quantidadeIngressos") ||
      params.get("qtd") ||
      params.get("quantidadeTotal");

    const quantidadeCorrigida = normalizarQuantidadeIngressos(quantidadeParam);

    const sextoIngressoParam =
      parametroAtivo(params, [
        "sextoIngresso",
        "sexto",
        "especial",
        "eternizados",
        "incluirSextoIngresso",
      ]) || quantidadeCorrigida > QUANTIDADE_PARA_LIBERAR_SEXTO;

    const nomeEternizadoParam =
      params.get("nomeIngressoEternizado") ||
      params.get("nome_ingresso_eternizado") ||
      "";

    setModoCadastro("compra");
    setTipoCompra("ingresso-solidario-colecionavel");
    setQuantidadeIngressos(quantidadeCorrigida);
    setIncluirSextoIngresso(
      sextoIngressoParam &&
        quantidadeCorrigida >= QUANTIDADE_PARA_LIBERAR_SEXTO,
    );
    setNomeIngressoEternizado(nomeEternizadoParam);
    setIngressosSelecionadosParametro(params.get("ingressosSelecionados"));
    setCarregouParametros(true);
  }, []);

  const ehHotDogDay = tipoCompra === "hot-dog-day";
  const ehProjetoRevela =
    tipoCompra === "cota-projeto-revela" ||
    tipoCompra === "ingresso-projeto-revela";
  const ehCotaProjetoRevela = tipoCompra === "cota-projeto-revela";

  const quantidadeIngressosSegura =
    normalizarQuantidadeIngressos(quantidadeIngressos);

  const quantidadeTotal = ehProjetoRevela
    ? 1
    : ehHotDogDay
      ? quantidadeIngressosSegura
      : quantidadeIngressosSegura + (incluirSextoIngresso ? 1 : 0);

  const kgAlimentos = ehProjetoRevela
    ? 0
    : calcularKgAlimentos(
        ehHotDogDay,
        quantidadeIngressosSegura,
        incluirSextoIngresso,
      );

  const ingressosSelecionadosResumo = useMemo(() => {
    return obterResumoIngressosSelecionados(
      ingressosSelecionadosParametro,
      mapaIngressosColecao,
      ingressoEternizado,
    );
  }, [
    ingressosSelecionadosParametro,
    mapaIngressosColecao,
    ingressoEternizado,
  ]);

  const totalOriginal = useMemo(() => {
    if (ehProjetoRevela) {
      return valorUrl ?? 0;
    }

    if (ehHotDogDay) {
      return quantidadeIngressosSegura * VALOR_HOT_DOG_DAY;
    }

    return (
      quantidadeIngressosSegura * VALOR_INGRESSO_COLECIONAVEL +
      (incluirSextoIngresso ? VALOR_SEXTO_INGRESSO : 0)
    );
  }, [
    ehProjetoRevela,
    ehHotDogDay,
    quantidadeIngressosSegura,
    incluirSextoIngresso,
    valorUrl,
  ]);

  const total =
    modoAdminTeste && valorAdminTeste !== null
      ? valorAdminTeste
      : totalOriginal;

  function voltarParaInicio() {
    window.location.href = "/";
  }

  function voltarParaRanking() {
    window.location.href = "/ranking-do-bem";
  }

  function voltarParaProjetoRevela() {
    window.location.href = "/projeto-revela";
  }
function irParaCadastroRanking(perfil: PerfilRanking) {
    window.location.href = `/ranking-do-bem?tipo=ranking-do-bem&perfil=${perfil}`;
  }

  async function salvarCadastroRanking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");

    if (perfilRanking === "pessoa-fisica") {
      if (!nome.trim()) {
        setErro("Informe seu nome completo.");
        return;
      }

      if (!validarEmail(email)) {
        setErro("Informe um e-mail válido.");
        return;
      }

      if (!validarTelefone(telefone)) {
        setErro("Informe um telefone válido com DDD.");
        return;
      }

      if (!validarCpf(cpf)) {
        setErro("Informe um CPF válido.");
        return;
      }

      if (!cidade.trim()) {
        setErro("Informe sua cidade.");
        return;
      }

      if (!autorizaUsoNomeImagem) {
        setErro(
          "Para participar oficialmente do Ranking do Bem, é necessário autorizar o uso de nome, imagem e identificação pública.",
        );
        return;
      }

      try {
        setEnviando(true);

        const dataAutorizacao = new Date().toISOString();

        const resposta = await fetch("/api/ranking/cadastro", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nome: nome.trim(),
            email: email.trim().toLowerCase(),
            telefone: limparNumero(telefone),
            cpf: limparNumero(cpf),
            cidade: cidade.trim(),
            perfil: "pessoa-fisica",
            tipo: "pessoa-fisica",
            origem: "ranking-do-bem",
            autorizaUsoNomeImagem: true,
            autorizacaoImagemNome: true,
            identificacaoPublicaAutorizada: true,
            textoAutorizacao: TEXTO_AUTORIZACAO_RANKING,
            dataAutorizacao,
            origemAutorizacao: "cadastro-ranking-do-bem",
          }),
        });

        const resultado = await lerRespostaJsonSegura(resposta);

        if (!resposta.ok || !resultado?.ok) {
          setErro(
            resultado?.erro ||
              resultado?.error ||
              resultado?.message ||
              "Não foi possível concluir o cadastro. Tente novamente.",
          );
          setEnviando(false);
          return;
        }

        window.location.href = "/ranking-do-bem?cadastro=sucesso";
        return;
      } catch (error) {
        console.error("Erro ao cadastrar pessoa física no Ranking do Bem:", error);
        setErro("Erro ao enviar cadastro. Verifique sua conexão e tente novamente.");
        setEnviando(false);
        return;
      }
    }

    if (!nomeEmpresa.trim()) {
      setErro("Informe o nome da empresa.");
      return;
    }

    if (!validarCnpj(cnpj)) {
      setErro("Informe um CNPJ válido.");
      return;
    }

    if (!responsavelEmpresa.trim()) {
      setErro("Informe o nome do responsável.");
      return;
    }

    if (!validarEmail(email)) {
      setErro("Informe um e-mail válido.");
      return;
    }

    if (!validarTelefone(telefone)) {
      setErro("Informe um telefone válido com DDD.");
      return;
    }

    if (!cidade.trim()) {
      setErro("Informe a cidade da empresa.");
      return;
    }

    if (!autorizaUsoNomeImagem) {
      setErro(
        "Para participar oficialmente do Ranking do Bem, é necessário autorizar o uso de nome, imagem, identificação pública e divulgação da empresa.",
      );
      return;
    }

    try {
      setEnviando(true);

      const dataAutorizacao = new Date().toISOString();

      const resposta = await fetch("/api/ranking/cadastro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: nomeEmpresa.trim(),
          nomeEmpresa: nomeEmpresa.trim(),
          responsavel: responsavelEmpresa.trim(),
          responsavelEmpresa: responsavelEmpresa.trim(),
          email: email.trim().toLowerCase(),
          telefone: limparNumero(telefone),
          cnpj: limparNumero(cnpj),
          cidade: cidade.trim(),
          perfil: "empresa",
          tipo: "empresa",
          origem: "ranking-do-bem",
          autorizaUsoNomeImagem: true,
          autorizacaoImagemNome: true,
          identificacaoPublicaAutorizada: true,
          textoAutorizacao: TEXTO_AUTORIZACAO_RANKING,
          dataAutorizacao,
          origemAutorizacao: "cadastro-ranking-do-bem",
        }),
      });

      const resultado = await lerRespostaJsonSegura(resposta);

      if (!resposta.ok || !resultado?.ok) {
        setErro(
          resultado?.erro ||
            resultado?.error ||
            resultado?.message ||
            "Não foi possível concluir o cadastro da empresa. Tente novamente.",
        );
        setEnviando(false);
        return;
      }

      window.location.href = "/ranking-do-bem?cadastro=sucesso";
    } catch (error) {
      console.error("Erro ao cadastrar empresa no Ranking do Bem:", error);
      setErro("Erro ao enviar cadastro. Verifique sua conexão e tente novamente.");
      setEnviando(false);
    }
  }

  function continuarParaPagamento(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");

    if (!nome.trim()) {
      setErro("Informe seu nome completo.");
      return;
    }

    if (!validarEmail(email)) {
      setErro("Informe um e-mail válido.");
      return;
    }

    if (!validarTelefone(telefone)) {
      setErro("Informe um telefone válido com DDD.");
      return;
    }

    if (!validarCpf(cpf)) {
      setErro("Informe um CPF válido.");
      return;
    }

    if (
      !ehHotDogDay &&
      !ehProjetoRevela &&
      incluirSextoIngresso &&
      quantidadeIngressosSegura < QUANTIDADE_PARA_LIBERAR_SEXTO
    ) {
      setErro(
        "O 6º ingresso especial só pode ser liberado com 5 ingressos comuns.",
      );
      return;
    }

    setEnviando(true);

    const nomeParaIngressoEternizado =
      !ehHotDogDay && !ehProjetoRevela && incluirSextoIngresso
        ? nomeIngressoEternizado.trim() || nome.trim()
        : "";

    const valorParaCheckout =
      modoAdminTeste && valorAdminTeste !== null
        ? valorAdminTeste
        : valorUrl ?? totalOriginal;

    const paramsOriginais = new URLSearchParams(window.location.search);

    const produtoParametro =
      paramsOriginais.get("produto") ||
      (ehHotDogDay
        ? "hot-dog-day"
        : ehCotaProjetoRevela
          ? paramsOriginais.get("plano") || "cota-projeto-revela"
          : "ingresso-solidario-colecionavel");

    const tituloParametro =
      paramsOriginais.get("titulo") ||
      (ehHotDogDay
        ? "Ingresso Hot Dog Day"
        : ehCotaProjetoRevela
          ? `Cota mensal — ${paramsOriginais.get("plano") || "Projeto Revela"}`
          : paramsOriginais.get("titulo") ||
            `Ingresso Solidário Colecionável ${anoColecao}`);

    const dadosCadastro = {
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      telefone: limparNumero(telefone),
      cpf: limparNumero(cpf),
      ingressos: ehProjetoRevela ? 1 : quantidadeIngressosSegura,
      ingressosSelecionados: ehHotDogDay ? null : ingressosSelecionadosParametro,
      sextoIngresso: ehHotDogDay || ehProjetoRevela ? false : incluirSextoIngresso,
      quantidadeTotal,
      kgAlimentos,
      total: valorParaCheckout,
      tipo: tipoCompra,
      colecaoAno: ehHotDogDay || ehProjetoRevela ? null : anoColecao,
      anoColecao: ehHotDogDay || ehProjetoRevela ? null : anoColecao,
      nomeProduto: tituloParametro,
      produtoId: produtoParametro,
      projeto: projetoUrl,
      plano: planoUrl,
      nomeIngressoEternizado: nomeParaIngressoEternizado,
    };

    sessionStorage.setItem(
      STORAGE_KEYS.cadastro,
      JSON.stringify(dadosCadastro),
    );

    const params = new URLSearchParams({
      tipo: tipoCompra,
      ingressos: String(ehProjetoRevela ? 1 : quantidadeIngressosSegura),
      sextoIngresso: "nao",
      quantidadeTotal: String(quantidadeTotal),
      kgAlimentos: String(kgAlimentos),
    });

    const modoAdmin =
      paramsOriginais.get("admin") === "true" ||
      paramsOriginais.get("teste") === "true";

    const ingressosSelecionadosOriginal =
      paramsOriginais.get("ingressosSelecionados") ||
      ingressosSelecionadosParametro;

    params.set("produto", produtoParametro);
    params.set("titulo", tituloParametro);
    params.set("valor", String(valorParaCheckout));

    const projetoOriginal = paramsOriginais.get("projeto");
    if (projetoOriginal) {
      params.set("projeto", projetoOriginal);
    }

    const planoOriginal = paramsOriginais.get("plano");
    if (planoOriginal) {
      params.set("plano", planoOriginal);
    }

    if (!ehHotDogDay && !ehProjetoRevela) {
      params.set("anoColecao", String(anoColecao));
      params.set("colecaoAno", String(anoColecao));
    }

    if (!ehHotDogDay && !ehProjetoRevela && ingressosSelecionadosOriginal) {
      params.set("ingressosSelecionados", ingressosSelecionadosOriginal);
    }

    if (nomeParaIngressoEternizado) {
      params.set("nomeIngressoEternizado", nomeParaIngressoEternizado);
    }

    if (modoAdmin) {
      params.set("admin", "true");
      params.set("teste", "true");
    }

    if (!ehHotDogDay && !ehProjetoRevela) {
      salvarPastaColecionadorLocal({
        cpf: limparNumero(cpf),
        incluirSextoIngresso,
        quantidadeIngressos: quantidadeIngressosSegura,
        nomeIngressoEternizado: nomeParaIngressoEternizado,
        mapaIngressosColecao,
        ingressoEternizado,
      });
    }

    window.location.href = `/checkout/ingressos?${params.toString()}`;
  }

  if (!carregouParametros) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#dff6ff] px-4">
        <div className="rounded-3xl bg-white p-8 text-center shadow-xl">
          <p className="text-lg font-black text-gray-900">
            Carregando cadastro...
          </p>
        </div>
      </main>
    );
  }
if (modoCadastro === "home") {
  const cadastroSucesso =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("cadastro") === "sucesso";

  return (
    <main className="min-h-screen bg-[#fff7e8] px-4 py-8 text-gray-950">
      <section className="mx-auto max-w-6xl">
        <div className="rounded-[2rem] bg-white p-6 shadow-xl md:p-10">
          <button
            type="button"
            onClick={voltarParaInicio}
            className="rounded-full bg-gray-100 px-4 py-2 text-sm font-black text-gray-700 hover:bg-gray-200"
          >
            Voltar para o início
          </button>

          {cadastroSucesso && (
            <div className="mt-6 rounded-3xl border border-green-200 bg-green-50 p-5 text-green-800">
              <p className="text-sm font-black uppercase tracking-wide">
                Cadastro concluído
              </p>

              <p className="mt-2 text-sm font-bold leading-relaxed">
                Parabéns! Seu cadastro no Ranking do Bem foi realizado com
                sucesso. Agora sua participação poderá ser considerada nas
                ações, pontuações e reconhecimentos oficiais.
              </p>
            </div>
          )}

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="inline-flex rounded-full bg-yellow-400 px-4 py-2 text-sm font-black uppercase tracking-wide text-gray-950">
                Ranking do Bem Hot Dogueres
              </p>

              <h1 className="mt-6 text-4xl font-black leading-tight text-gray-900 md:text-6xl">
                Quem ajuda também entra para a história.
              </h1>

              <p className="mt-5 max-w-2xl text-lg font-bold leading-relaxed text-gray-700 md:text-xl">
                O Ranking do Bem reconhece pessoas, empresas e parceiros que
                fortalecem as ações sociais do Ecossistema Hot Dogueres.
                Compras aprovadas, campanhas, voluntariado, cotas, permutas e
                parcerias podem gerar pontuação conforme validação oficial.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => irParaCadastroRanking("pessoa-fisica")}
                  className="rounded-full bg-red-600 px-6 py-4 text-base font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-red-700"
                >
                  Cadastrar pessoa física
                </button>

                <button
                  type="button"
                  onClick={() => irParaCadastroRanking("empresa")}
                  className="rounded-full bg-gray-950 px-6 py-4 text-base font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-gray-800"
                >
                  Cadastrar empresa
                </button>
              </div>

              <p className="mt-4 text-sm font-bold leading-relaxed text-gray-500">
                O cadastro oficial é necessário para aparecer no ranking,
                participar das divulgações, reconhecimentos públicos e
                possíveis premiações.
              </p>
            </div>

            <aside className="rounded-[2rem] border border-yellow-200 bg-yellow-50 p-6 shadow-inner md:p-8">
              <p className="text-sm font-black uppercase tracking-wide text-yellow-800">
                Como funciona
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="font-black text-gray-950">
                    1. Faça o cadastro oficial
                  </p>
                  <p className="mt-1 text-sm font-bold text-gray-600">
                    Escolha pessoa física ou empresa e autorize a participação
                    pública no Ranking do Bem.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="font-black text-gray-950">
                    2. Participe das ações
                  </p>
                  <p className="mt-1 text-sm font-bold text-gray-600">
                    Compras aprovadas, eventos, campanhas, parcerias e ações
                    sociais podem gerar pontos.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="font-black text-gray-950">
                    3. Pontuação validada
                  </p>
                  <p className="mt-1 text-sm font-bold text-gray-600">
                    A pontuação passa por validação para garantir justiça,
                    transparência e segurança.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="font-black text-gray-950">
                    4. Reconhecimento público
                  </p>
                  <p className="mt-1 text-sm font-bold text-gray-600">
                    Os destaques poderão aparecer em divulgações oficiais,
                    certificados, eventos e cerimônias de reconhecimento.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-[2rem] bg-white p-6 shadow-lg">
            <p className="text-sm font-black uppercase tracking-wide text-red-600">
              Pessoas físicas
            </p>
            <h2 className="mt-3 text-2xl font-black text-gray-950">
              Participação individual
            </h2>
            <p className="mt-3 text-sm font-bold leading-relaxed text-gray-600">
              Ideal para clientes, voluntários, apoiadores e participantes das
              campanhas solidárias.
            </p>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-lg">
            <p className="text-sm font-black uppercase tracking-wide text-red-600">
              Empresas
            </p>
            <h2 className="mt-3 text-2xl font-black text-gray-950">
              Reconhecimento empresarial
            </h2>
            <p className="mt-3 text-sm font-bold leading-relaxed text-gray-600">
              Empresas parceiras podem ser reconhecidas por cotas, permutas,
              patrocínios e ações validadas.
            </p>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-lg">
            <p className="text-sm font-black uppercase tracking-wide text-red-600">
              Impacto social
            </p>
            <h2 className="mt-3 text-2xl font-black text-gray-950">
              Pontos com propósito
            </h2>
            <p className="mt-3 text-sm font-bold leading-relaxed text-gray-600">
              O objetivo é valorizar quem ajuda a transformar alimento,
              presença e parceria em impacto real.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-[2rem] bg-gray-950 p-6 text-white shadow-xl md:p-8">
          <p className="text-sm font-black uppercase tracking-wide text-yellow-300">
            Próximo passo
          </p>

          <h2 className="mt-3 text-3xl font-black">
            Depois do cadastro, as pontuações aparecem conforme as ações forem
            aprovadas.
          </h2>

          <p className="mt-4 max-w-3xl text-sm font-bold leading-relaxed text-gray-300 md:text-base">
            O Ranking do Bem deve considerar somente registros validados:
            compras confirmadas, parcerias aprovadas, cotas, permutas,
            campanhas sociais e participações oficiais. Assim o ranking fica
            justo para pessoas físicas e empresas.
          </p>
        </div>
      </section>
    </main>
  );
}

  if (modoCadastro === "ranking") {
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
              Preencha seus dados para participar oficialmente do Ranking do Bem
              como{" "}
              <strong>
                {perfilRanking === "empresa" ? "empresa" : "pessoa física"}
              </strong>
              .
            </p>

            <div className="mt-5 rounded-3xl border border-yellow-300 bg-yellow-50 p-5">
              <p className="text-sm font-black uppercase tracking-wide text-yellow-800">
                Importante
              </p>

              <p className="mt-2 text-sm font-bold leading-relaxed text-gray-700">
                Compras, ações sociais, parcerias e participações podem gerar
                pontos, mas não substituem este cadastro. Para aparecer
                oficialmente no Ranking do Bem e participar das divulgações,
                reconhecimentos e possíveis premiações, é necessário concluir
                este cadastro.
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

              <label className="flex cursor-pointer gap-3 rounded-3xl border border-red-200 bg-red-50 p-5">
                <input
                  type="checkbox"
                  checked={autorizaUsoNomeImagem}
                  onChange={(event) =>
                    setAutorizaUsoNomeImagem(event.target.checked)
                  }
                  className="mt-1 h-5 w-5 shrink-0 accent-red-600"
                />

                <span className="text-sm leading-relaxed text-gray-800">
                  <strong className="block text-gray-950">
                    Autorização obrigatória para participar do Ranking do Bem
                  </strong>
                  Autorizo o uso do meu nome, imagem, identificação pública,
                  empresa quando aplicável, posição no ranking, fotos e vídeos
                  relacionados ao Ranking do Bem, ações, eventos, divulgações
                  institucionais e cerimônias de reconhecimento. Estou ciente de
                  que os primeiros colocados poderão ser divulgados publicamente
                  e chamados ao palco em eventos oficiais de premiação ou
                  reconhecimento.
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
                  Cadastro oficial
                </p>
                <p className="mt-1 text-sm font-bold text-gray-600">
                  Para participar oficialmente do Ranking do Bem, é necessário
                  concluir este cadastro.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-black text-gray-950">
                  Compras aprovadas
                </p>
                <p className="mt-1 text-sm font-bold text-gray-600">
                  Ingressos, camisas, livros e kits solidários podem gerar
                  pontos após confirmação.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-black text-gray-950">
                  Voluntariado
                </p>
                <p className="mt-1 text-sm font-bold text-gray-600">
                  Participações confirmadas em ações sociais também podem
                  pontuar.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-black text-gray-950">
                  Empresas parceiras
                </p>
                <p className="mt-1 text-sm font-bold text-gray-600">
                  Patrocínios, cotas, permutas e parcerias validadas entram no
                  Ranking do Bem.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-3xl bg-yellow-50 p-5">
              <p className="text-sm font-black uppercase tracking-wide text-yellow-700">
                Reconhecimento público
              </p>

              <p className="mt-2 text-sm text-gray-700">
                Ao se cadastrar, o participante autoriza a divulgação do nome,
                imagem e identificação pública em materiais oficiais. Os
                primeiros colocados poderão ser chamados ao palco no evento de
                reconhecimento do fim do ano.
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
            onClick={
              ehProjetoRevela ? voltarParaProjetoRevela : voltarParaInicio
            }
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

          <div className="mt-5 rounded-3xl border border-yellow-300 bg-yellow-50 p-5">
            <p className="text-sm font-black uppercase tracking-wide text-yellow-800">
              Aviso sobre o Ranking do Bem
            </p>

            <p className="mt-2 text-sm font-bold leading-relaxed text-gray-700">
              Esta compra pode gerar pontos quando for aprovada, mas o cadastro
              de comprador não substitui o cadastro oficial no Ranking do Bem.
              Para aparecer oficialmente no ranking, participar das divulgações,
              reconhecimentos e possíveis premiações, cadastre-se na página do
              Ranking do Bem.
            </p>

            <button
              type="button"
              onClick={() => {
                window.location.href = "/ranking-do-bem";
              }}
              className="mt-4 rounded-full bg-gray-950 px-5 py-3 text-sm font-black uppercase tracking-wide text-white hover:bg-gray-800"
            >
              Ir para o Ranking do Bem
            </button>
          </div>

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
                  <strong>{formatarMoeda(valorUrl ?? 0)}</strong>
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

                {ingressosSelecionadosResumo.length > 0 && (
                  <div className="flex justify-between gap-4 text-gray-700">
                    <span>Modelos escolhidos</span>
                    <strong className="max-w-[220px] text-right">
                      {ingressosSelecionadosResumo.join(", ")}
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
                  <span>Subtotal</span>
                  <strong>
                    {formatarMoeda(
                      quantidadeIngressosSegura *
                        VALOR_INGRESSO_COLECIONAVEL,
                    )}
                  </strong>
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
                </div>
              </>
            )}

            <div className="flex justify-between border-t border-gray-200 pt-4 text-gray-700">
              <span>
                {ehHotDogDay ? "Quantidade total" : "Total de itens"}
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
                : "Nesta etapa fazemos a validação básica do CPF. Depois, quando ligarmos o banco de dados, a regra completa vai verificar as compras anteriores desse CPF."}
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
