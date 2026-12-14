"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

const TEXTO_AUTORIZACAO_RANKING =
  "Autorizo o Ecossistema Hot Dogueres a utilizar meu nome, imagem, identificação pública, empresa, posição no ranking, registros de participação, fotos e vídeos relacionados ao Ranking do Bem, eventos, ações sociais, divulgações institucionais, materiais digitais, impressos, redes sociais, site oficial e cerimônias de reconhecimento. Estou ciente de que os primeiros colocados poderão ser divulgados publicamente e chamados ao palco em eventos oficiais de premiação ou reconhecimento.";

type PerfilRanking = "pessoa-fisica" | "empresa";
type TelaRanking = "home" | "cadastro";

type ResultadoApi = {
  ok?: boolean;
  erro?: string;
  error?: string;
  message?: string;
  mensagem?: string;
};

type RankingItem = {
  id: string;
  nome: string;
  cidade?: string;
  pontos: number;
  posicao?: number;
  perfil: PerfilRanking;
};

type RankingRespostaNormalizada = {
  pessoasFisicas: RankingItem[];
  empresas: RankingItem[];
};

function limparNumero(valor: string) {
  return String(valor || "").replace(/\D/g, "");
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

function ehObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === "object" && valor !== null && !Array.isArray(valor);
}

function pegarTexto(objeto: Record<string, unknown>, chaves: string[]) {
  for (const chave of chaves) {
    const valor = objeto[chave];

    if (typeof valor === "string" && valor.trim()) {
      return valor.trim();
    }

    if (typeof valor === "number" && Number.isFinite(valor)) {
      return String(valor);
    }
  }

  return "";
}

function pegarNumero(objeto: Record<string, unknown>, chaves: string[]) {
  for (const chave of chaves) {
    const valor = objeto[chave];

    if (typeof valor === "number" && Number.isFinite(valor)) {
      return valor;
    }

    if (typeof valor === "string") {
      const numero = Number(valor);

      if (Number.isFinite(numero)) {
        return numero;
      }
    }
  }

  return 0;
}

function normalizarItemRanking(
  item: unknown,
  index: number,
  perfilPadrao: PerfilRanking,
): RankingItem | null {
  if (!ehObjeto(item)) return null;

  const nome =
    pegarTexto(item, [
      "nome",
      "nome_publico",
      "nomePublico",
      "nome_empresa",
      "nomeEmpresa",
      "empresa",
      "participante",
      "razao_social",
      "razaoSocial",
    ]) || "Participante";

  const tipoTexto = pegarTexto(item, ["perfil", "tipo", "categoria"]).toLowerCase();

  const perfil: PerfilRanking =
    tipoTexto.includes("empresa") ||
    tipoTexto.includes("juridica") ||
    tipoTexto.includes("jurídica") ||
    tipoTexto.includes("parceiro") ||
    tipoTexto.includes("patrocinador")
      ? "empresa"
      : perfilPadrao;

  const pontos = pegarNumero(item, [
    "pontos",
    "pontuacao",
    "pontuação",
    "total_pontos",
    "totalPontos",
    "score",
  ]);

  const posicao = pegarNumero(item, ["posicao", "posição", "ranking", "rank"]);

  const id =
    pegarTexto(item, ["id", "usuario_id", "usuarioId", "participante_id"]) ||
    `${perfil}-${index + 1}-${nome}`;

  const cidade = pegarTexto(item, ["cidade", "cidade_estado", "cidadeEstado", "uf"]);

  return {
    id,
    nome,
    cidade,
    pontos,
    posicao: posicao > 0 ? posicao : index + 1,
    perfil,
  };
}

function ordenarRanking(itens: RankingItem[]) {
  return [...itens]
    .sort((a, b) => {
      if (b.pontos !== a.pontos) return b.pontos - a.pontos;
      return a.nome.localeCompare(b.nome, "pt-BR");
    })
    .map((item, index) => ({
      ...item,
      posicao: index + 1,
    }));
}

function normalizarRankingResposta(dados: unknown): RankingRespostaNormalizada {
  if (Array.isArray(dados)) {
    const todos = dados
      .map((item, index) => normalizarItemRanking(item, index, "pessoa-fisica"))
      .filter((item): item is RankingItem => Boolean(item));

    return {
      pessoasFisicas: ordenarRanking(
        todos.filter((item) => item.perfil === "pessoa-fisica"),
      ),
      empresas: ordenarRanking(todos.filter((item) => item.perfil === "empresa")),
    };
  }

  if (!ehObjeto(dados)) {
    return {
      pessoasFisicas: [],
      empresas: [],
    };
  }

  const origemPessoas =
    dados.pessoasFisicas ||
    dados.pessoas_fisicas ||
    dados.pessoaFisica ||
    dados.pessoas ||
    dados.rankingPessoasFisicas ||
    dados.ranking_pessoas_fisicas ||
    [];

  const origemEmpresas =
    dados.empresas ||
    dados.pessoasJuridicas ||
    dados.pessoas_juridicas ||
    dados.rankingEmpresas ||
    dados.ranking_empresas ||
    [];

  const pessoasFisicas = Array.isArray(origemPessoas)
    ? origemPessoas
        .map((item, index) => normalizarItemRanking(item, index, "pessoa-fisica"))
        .filter((item): item is RankingItem => Boolean(item))
    : [];

  const empresas = Array.isArray(origemEmpresas)
    ? origemEmpresas
        .map((item, index) => normalizarItemRanking(item, index, "empresa"))
        .filter((item): item is RankingItem => Boolean(item))
    : [];

  return {
    pessoasFisicas: ordenarRanking(pessoasFisicas),
    empresas: ordenarRanking(empresas),
  };
}

function CardExplicacao({
  titulo,
  texto,
}: {
  titulo: string;
  texto: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <p className="font-black text-gray-950">{titulo}</p>
      <p className="mt-1 text-sm font-bold leading-relaxed text-gray-600">
        {texto}
      </p>
    </div>
  );
}

function RankingTabela({
  titulo,
  subtitulo,
  itens,
  carregando,
  erro,
  vazio,
  destaque,
}: {
  titulo: string;
  subtitulo: string;
  itens: RankingItem[];
  carregando: boolean;
  erro: string;
  vazio: string;
  destaque: "red" | "dark";
}) {
  const corTitulo = destaque === "red" ? "text-red-600" : "text-gray-950";
  const corPosicao =
    destaque === "red"
      ? "bg-red-600 text-white"
      : "bg-gray-950 text-white";

  return (
    <section className="rounded-[2rem] bg-white p-6 shadow-xl md:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={`text-sm font-black uppercase tracking-wide ${corTitulo}`}>
            {titulo}
          </p>
          <h2 className="mt-2 text-2xl font-black text-gray-950 md:text-3xl">
            {subtitulo}
          </h2>
        </div>

        <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-black text-gray-700">
          {itens.length} participante{itens.length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="mt-6 overflow-hidden rounded-3xl border border-gray-100">
        <div className="grid grid-cols-[80px_1fr_110px] bg-gray-950 px-4 py-3 text-xs font-black uppercase tracking-wide text-white sm:grid-cols-[90px_1fr_150px]">
          <span>Posição</span>
          <span>Nome</span>
          <span className="text-right">Pontos</span>
        </div>

        {carregando ? (
          <div className="bg-gray-50 p-6 text-center text-sm font-bold text-gray-600">
            Carregando ranking...
          </div>
        ) : erro ? (
          <div className="bg-yellow-50 p-6 text-center text-sm font-bold text-yellow-800">
            {erro}
          </div>
        ) : itens.length === 0 ? (
          <div className="bg-gray-50 p-6 text-center text-sm font-bold text-gray-600">
            {vazio}
          </div>
        ) : (
          <div className="divide-y divide-gray-100 bg-white">
            {itens.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-[80px_1fr_110px] items-center gap-2 px-4 py-4 sm:grid-cols-[90px_1fr_150px]"
              >
                <div>
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-black ${corPosicao}`}
                  >
                    {item.posicao}º
                  </span>
                </div>

                <div className="min-w-0">
                  <p className="truncate font-black text-gray-950">{item.nome}</p>
                  {item.cidade && (
                    <p className="mt-1 truncate text-xs font-bold text-gray-500">
                      {item.cidade}
                    </p>
                  )}
                </div>

                <div className="text-right">
                  <p className="font-black text-gray-950">
                    {item.pontos.toLocaleString("pt-BR")}
                  </p>
                  <p className="text-xs font-bold text-gray-500">pontos</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function RankingDoBemPage() {
  const [carregouParametros, setCarregouParametros] = useState(false);
  const [tela, setTela] = useState<TelaRanking>("home");
  const [perfilRanking, setPerfilRanking] =
    useState<PerfilRanking>("pessoa-fisica");

  const [carregandoRankings, setCarregandoRankings] = useState(true);
  const [erroRankings, setErroRankings] = useState("");
  const [rankingPessoasFisicas, setRankingPessoasFisicas] = useState<
    RankingItem[]
  >([]);
  const [rankingEmpresas, setRankingEmpresas] = useState<RankingItem[]>([]);

  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");
  const [cidade, setCidade] = useState("Aracaju/SE");

  const [nomeEmpresa, setNomeEmpresa] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [responsavelEmpresa, setResponsavelEmpresa] = useState("");

  const [autorizaUsoNomeImagem, setAutorizaUsoNomeImagem] = useState(false);
  const [cadastroSucesso, setCadastroSucesso] = useState(false);

  const tituloFormulario = useMemo(() => {
    return perfilRanking === "empresa"
      ? "Cadastro de empresa no Ranking do Bem"
      : "Cadastro de pessoa física no Ranking do Bem";
  }, [perfilRanking]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const perfilParam = params.get("perfil");
    const tipoParam = params.get("tipo");
    const modoParam = params.get("modo");
    const cadastroParam = params.get("cadastro");

    if (cadastroParam === "sucesso") {
      setCadastroSucesso(true);
      setTela("home");
      setCarregouParametros(true);
      return;
    }

    const deveAbrirCadastro =
      tipoParam === "ranking-do-bem" ||
      modoParam === "ranking" ||
      params.get("origem") === "ranking-do-bem" ||
      params.get("ranking") === "true";

    if (deveAbrirCadastro) {
      setPerfilRanking(perfilParam === "empresa" ? "empresa" : "pessoa-fisica");
      setTela("cadastro");
      setCarregouParametros(true);
      return;
    }

    setTela("home");
    setCarregouParametros(true);
  }, []);

  useEffect(() => {
    async function carregarRankings() {
      try {
        setCarregandoRankings(true);
        setErroRankings("");

        const resposta = await fetch("/api/ranking", {
          method: "GET",
          cache: "no-store",
        });

        if (!resposta.ok) {
          setRankingPessoasFisicas([]);
          setRankingEmpresas([]);
          setErroRankings(
            "O ranking ainda não retornou dados. Quando a API estiver conectada, os participantes aparecerão aqui.",
          );
          setCarregandoRankings(false);
          return;
        }

        const dados: unknown = await resposta.json();
        const ranking = normalizarRankingResposta(dados);

        setRankingPessoasFisicas(ranking.pessoasFisicas);
        setRankingEmpresas(ranking.empresas);
        setCarregandoRankings(false);
      } catch (error) {
        console.error("Erro ao carregar Ranking do Bem:", error);
        setRankingPessoasFisicas([]);
        setRankingEmpresas([]);
        setErroRankings(
          "Não foi possível carregar os rankings agora. Tente novamente em alguns instantes.",
        );
        setCarregandoRankings(false);
      }
    }

    carregarRankings();
  }, []);

  function voltarParaInicio() {
    window.location.href = "/";
  }

  function abrirCadastro(perfil: PerfilRanking) {
    setPerfilRanking(perfil);
    setTela("cadastro");
    setErro("");
    setAutorizaUsoNomeImagem(false);

    const params = new URLSearchParams({
      tipo: "ranking-do-bem",
      perfil,
    });

    window.history.pushState(null, "", `/ranking-do-bem?${params.toString()}`);
  }

  function voltarParaRanking() {
    setTela("home");
    setErro("");
    setAutorizaUsoNomeImagem(false);
    window.history.pushState(null, "", "/ranking-do-bem");
  }

  async function salvarCadastroRanking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");

    if (perfilRanking === "pessoa-fisica") {
      if (!nome.trim()) {
        setErro("Informe seu nome completo.");
        return;
      }

      if (!validarCpf(cpf)) {
        setErro("Informe um CPF válido.");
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
              resultado?.mensagem ||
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
            resultado?.mensagem ||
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

  if (!carregouParametros) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fff7e8] px-4">
        <div className="rounded-3xl bg-white p-8 text-center shadow-xl">
          <p className="text-lg font-black text-gray-900">
            Carregando Ranking do Bem...
          </p>
        </div>
      </main>
    );
  }

  if (tela === "cadastro") {
    return (
      <main className="min-h-screen bg-[#fff7e8] px-4 py-8 text-gray-950">
        <section className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-[2rem] bg-white p-6 shadow-xl md:p-8">
            <button
              type="button"
              onClick={voltarParaRanking}
              className="rounded-full bg-gray-100 px-4 py-2 text-sm font-black text-gray-700 hover:bg-gray-200"
            >
              Voltar para o Ranking
            </button>

            <p className="mt-6 inline-flex rounded-full bg-yellow-400 px-4 py-2 text-sm font-black uppercase tracking-wide text-gray-950">
              Ranking do Bem
            </p>

            <h1 className="mt-6 text-4xl font-black leading-tight text-gray-900 md:text-5xl">
              {tituloFormulario}
            </h1>

            <p className="mt-4 max-w-2xl text-lg font-bold leading-relaxed text-gray-700">
              Preencha os dados abaixo para participar oficialmente como{" "}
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
                Compras, ações sociais, cotas, permutas, parcerias e
                participações podem gerar pontos, mas precisam estar vinculadas
                a um cadastro oficial e/ou validação da equipe Hot Dogueres.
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
                      onChange={(event) => setCpf(formatarCpf(event.target.value))}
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
                      onChange={(event) => setCnpj(formatarCnpj(event.target.value))}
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
                  institucionais e cerimônias de reconhecimento.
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

          <aside className="rounded-[2rem] bg-white p-6 shadow-xl md:p-8">
            <p className="text-sm font-black uppercase tracking-wide text-red-600">
              Como funciona
            </p>

            <h2 className="mt-2 text-3xl font-black text-gray-900">
              Pontuação solidária
            </h2>

            <div className="mt-8 space-y-4 rounded-3xl bg-gray-50 p-5">
              <CardExplicacao
                titulo="Cadastro oficial"
                texto="Para participar oficialmente, é necessário concluir este cadastro."
              />

              <CardExplicacao
                titulo="Compras aprovadas"
                texto="Ingressos, camisas, livros, kits e clube podem gerar pontos após confirmação."
              />

              <CardExplicacao
                titulo="Validação manual"
                texto="Voluntariado, doações, permutas e ações presenciais entram após validação."
              />

              <CardExplicacao
                titulo="Empresas parceiras"
                texto="Patrocínios, cotas, permutas e parcerias validadas entram no ranking empresarial."
              />
            </div>

            <div className="mt-6 rounded-3xl bg-yellow-50 p-5">
              <p className="text-sm font-black uppercase tracking-wide text-yellow-700">
                Reconhecimento público
              </p>

              <p className="mt-2 text-sm font-bold leading-relaxed text-gray-700">
                O Ranking do Bem é um programa de reconhecimento por pontuação
                validada. Não é sorteio. Os destaques poderão ser divulgados em
                materiais oficiais e eventos da Hot Dogueres.
              </p>
            </div>
          </aside>
        </section>
      </main>
    );
  }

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
                  onClick={() => abrirCadastro("pessoa-fisica")}
                  className="rounded-full bg-red-600 px-6 py-4 text-base font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-red-700"
                >
                  Cadastrar pessoa física
                </button>

                <button
                  type="button"
                  onClick={() => abrirCadastro("empresa")}
                  className="rounded-full bg-gray-950 px-6 py-4 text-base font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-gray-800"
                >
                  Cadastrar empresa
                </button>
              </div>

              <p className="mt-4 text-sm font-bold leading-relaxed text-gray-500">
                O cadastro oficial é necessário para aparecer no ranking,
                participar das divulgações, reconhecimentos públicos e possíveis
                premiações.
              </p>
            </div>

            <aside className="rounded-[2rem] border border-yellow-200 bg-yellow-50 p-6 shadow-inner md:p-8">
              <p className="text-sm font-black uppercase tracking-wide text-yellow-800">
                Como funciona
              </p>

              <div className="mt-6 space-y-4">
                <CardExplicacao
                  titulo="1. Faça o cadastro oficial"
                  texto="Escolha pessoa física ou empresa e autorize a participação pública no Ranking do Bem."
                />

                <CardExplicacao
                  titulo="2. Participe das ações"
                  texto="Compras aprovadas, eventos, campanhas, parcerias e ações sociais podem gerar pontos."
                />

                <CardExplicacao
                  titulo="3. Pontuação validada"
                  texto="A pontuação passa por validação para garantir justiça, transparência e segurança."
                />

                <CardExplicacao
                  titulo="4. Reconhecimento público"
                  texto="Os destaques poderão aparecer em divulgações oficiais, certificados, eventos e cerimônias."
                />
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

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <RankingTabela
            titulo="Ranking geral"
            subtitulo="Pessoas físicas"
            itens={rankingPessoasFisicas}
            carregando={carregandoRankings}
            erro={erroRankings}
            vazio="Ainda não há pessoas físicas pontuadas no Ranking do Bem."
            destaque="red"
          />

          <RankingTabela
            titulo="Ranking geral"
            subtitulo="Empresas"
            itens={rankingEmpresas}
            carregando={carregandoRankings}
            erro={erroRankings}
            vazio="Ainda não há empresas pontuadas no Ranking do Bem."
            destaque="dark"
          />
        </div>

        <div className="mt-8 rounded-[2rem] bg-gray-950 p-6 text-white shadow-xl md:p-8">
          <p className="text-sm font-black uppercase tracking-wide text-yellow-300">
            Regulamento resumido
          </p>

          <h2 className="mt-3 text-3xl font-black">
            O Ranking do Bem é reconhecimento por pontuação validada.
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-white/10 p-5">
              <p className="font-black text-yellow-300">Não é sorteio</p>
              <p className="mt-2 text-sm font-bold leading-relaxed text-gray-300">
                A classificação depende dos pontos acumulados por compras,
                ações, parcerias e validações oficiais.
              </p>
            </div>

            <div className="rounded-3xl bg-white/10 p-5">
              <p className="font-black text-yellow-300">Pontos automáticos</p>
              <p className="mt-2 text-sm font-bold leading-relaxed text-gray-300">
                Compras e pagamentos aprovados podem gerar pontos automaticamente
                quando conectados ao sistema.
              </p>
            </div>

            <div className="rounded-3xl bg-white/10 p-5">
              <p className="font-black text-yellow-300">Pontos manuais</p>
              <p className="mt-2 text-sm font-bold leading-relaxed text-gray-300">
                Voluntariado, doações presenciais, permutas e ações sociais
                precisam de validação da equipe.
              </p>
            </div>

            <div className="rounded-3xl bg-white/10 p-5">
              <p className="font-black text-yellow-300">Categorias separadas</p>
              <p className="mt-2 text-sm font-bold leading-relaxed text-gray-300">
                Pessoas físicas e empresas aparecem em rankings próprios para
                manter a comparação justa.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
