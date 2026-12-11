"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";

type DadosContrato = {
  empresa: string;
  nomeFantasia: string;
  cnpj: string;
  responsavel: string;
  cpfResponsavel: string;
  cargo: string;
  email: string;
  telefone: string;
  cidade: string;
  estado: string;
  endereco: string;
  modalidade: string;
  investimento: string;
  segmento: string;
  instagram: string;
  site: string;
  mensagem: string;
};

type ModalidadeParceria = {
  nome: string;
  investimento: string;
  categoria: string;
  vagas: string;
  descricao: string;
  beneficios: string[];
};

type RespostaParceiro = {
  ok?: boolean;
  error?: string;
  detalhe?: string;
  parceiro?: unknown;
  whatsappUrl?: string;
  mensagemWhatsApp?: string;
};

const modalidadesParceria: ModalidadeParceria[] = [
  {
    nome: "Cota Alimentação — Plano Mensal",
    investimento: "12 parcelas de R$ 10.000,00 — total anual de R$ 120.000,00",
    categoria: "Alimentação",
    vagas: "8 cotas mensais",
    descricao:
      "Parceria anual com presença recorrente em todos os eventos, campanhas e materiais do Ecossistema Hot Dogueres.",
    beneficios: [
      "Pontuação forte no Ranking do Bem.",
      "Visibilidade em todos os eventos do ecossistema.",
      "Marca presente nos materiais institucionais e comerciais.",
      "Participação em bonificação de 10% sobre alimentos vendidos através dos ingressos do ecossistema.",
      "Parceria fixa para organização comercial e fidelidade da empresa.",
    ],
  },
  {
    nome: "Cota Alimentação — Festival Cultural",
    investimento: "R$ 150.000,00",
    categoria: "Alimentação",
    vagas: "1 cota para o Festival Cultural",
    descricao:
      "Cota especial para empresa que deseja exposição no maior evento do ecossistema.",
    beneficios: [
      "Divulgação no maior evento do Ecossistema Hot Dogueres.",
      "Participação na bonificação de 10% sobre alimentos vinculados ao evento.",
      "Exposição institucional em materiais do Festival Cultural.",
      "Associação direta da marca ao evento principal do ano.",
    ],
  },
  {
    nome: "Cota Alimentação — Vaga por Pontos",
    investimento: "Por desempenho no Ranking do Bem",
    categoria: "Alimentação",
    vagas: "1 vaga anual",
    descricao:
      "Cota destinada à empresa com melhor desempenho no Ranking do Bem, conforme critérios definidos pelo ecossistema.",
    beneficios: [
      "Empresa vencedora ganha participação adicional.",
      "Mais 10% nos direitos de vender alimentos para o ecossistema.",
      "Possibilidade de chegar a 20% de participação nos alimentos.",
      "Reconhecimento público pelo desempenho no Ranking do Bem.",
    ],
  },
  {
    nome: "Cota Ração — Plano Mensal",
    investimento: "12 parcelas de R$ 9.000,00 — total anual de R$ 108.000,00",
    categoria: "Alimentação Animal",
    vagas: "8 cotas mensais",
    descricao:
      "Parceria mensal para empresas ligadas ao setor pet, ração, proteção animal ou marcas que desejam apoiar ações voltadas aos animais.",
    beneficios: [
      "Pontuação no ranking com peso menor que a cota de alimentação.",
      "Visibilidade em campanhas de arrecadação de ração.",
      "Presença em materiais do ecossistema ligados à causa animal.",
      "Participação organizada em ações recorrentes ao longo do ano.",
    ],
  },
  {
    nome: "Cota Ração — Festival Cultural",
    investimento: "R$ 120.000,00",
    categoria: "Alimentação Animal",
    vagas: "1 cota para o Festival Cultural",
    descricao:
      "Cota especial para empresa que deseja associar sua marca à causa animal dentro do Festival Cultural.",
    beneficios: [
      "Participação em 10% das rações arrecadadas ou compradas pelo ecossistema, conforme regra comercial.",
      "Exposição no Festival Cultural.",
      "Associação da marca às ações de proteção animal.",
      "Presença institucional em materiais do evento.",
    ],
  },
  {
    nome: "Permuta Anual — Produto ou Serviço Oficial",
    investimento: "Sob análise, sem valor fixo por conta de reajustes",
    categoria: "Permuta",
    vagas: "Conforme necessidade anual",
    descricao:
      "Modelo em que uma empresa assume uma categoria de produto ou serviço durante todos os eventos do ano.",
    beneficios: [
      "Exemplo: água mineral oficial do ano.",
      "A quantidade anual será calculada somando a demanda dos eventos.",
      "Permite presença recorrente da marca no ecossistema.",
      "Condição definida conforme disponibilidade, logística e reajustes.",
    ],
  },
  {
    nome: "Permuta para Grande Evento",
    investimento: "Sob análise, sem valor fixo por conta de reajustes",
    categoria: "Permuta",
    vagas: "Conforme evento",
    descricao:
      "Modelo de permuta voltado para grandes eventos, como Festival Cultural, envolvendo itens essenciais da operação.",
    beneficios: [
      "Exemplos: pão, batatinha, água, estrutura, serviços ou insumos.",
      "Participação vinculada ao evento escolhido.",
      "Exposição proporcional à importância da permuta.",
      "Condição definida conforme demanda real do evento.",
    ],
  },
  {
    nome: "Projeto Revela — Adoção de 1 aluno",
    investimento: "R$ 850,00 por mês",
    categoria: "Projeto Revela",
    vagas: "Conforme disponibilidade",
    descricao:
      "Empresa assume mensalmente a formação de um aluno participante do Projeto Revela.",
    beneficios: [
      "Apoio direto a um aluno por mês.",
      "Participação em projeto social, cultural e educacional.",
      "Reconhecimento como empresa apoiadora do Projeto Revela.",
      "Possibilidade de acompanhamento institucional do impacto.",
    ],
  },
  {
    nome: "Projeto Revela — Adoção de 30 alunos",
    investimento: "R$ 25.000,00 por mês",
    categoria: "Projeto Revela",
    vagas: "1 turma de 30 alunos",
    descricao:
      "Empresa assume mensalmente uma turma completa de 30 alunos do Projeto Revela.",
    beneficios: [
      "Apoio direto a 30 crianças ou jovens.",
      "Reconhecimento como grande parceira educacional e cultural.",
      "Associação da marca à formação de novos talentos.",
      "Presença institucional nas ações do Projeto Revela.",
    ],
  },
  {
    nome: "Projeto Revela — Transporte para 30 crianças",
    investimento: "R$ 8.000,00 por mês",
    categoria: "Projeto Revela",
    vagas: "Transporte mensal",
    descricao:
      "Empresa assume o transporte mensal de 30 crianças participantes do Projeto Revela.",
    beneficios: [
      "Custeio da mobilidade dos alunos.",
      "Apoio direto à permanência das crianças no projeto.",
      "Reconhecimento como parceira de acesso e inclusão.",
      "Participação institucional nas comunicações do projeto.",
    ],
  },
  {
    nome: "Projeto Revela — Alimentação mensal",
    investimento: "R$ 8.000,00 por mês",
    categoria: "Projeto Revela",
    vagas: "Alimentação mensal",
    descricao:
      "Empresa assume a alimentação mensal dos alunos participantes do Projeto Revela.",
    beneficios: [
      "Custeio da alimentação dos participantes.",
      "Apoio direto à permanência e bem-estar dos alunos.",
      "Reconhecimento como parceira social do projeto.",
      "Participação institucional nas comunicações do Projeto Revela.",
    ],
  },
  {
    nome: "Outra modalidade personalizada",
    investimento: "A definir em proposta",
    categoria: "Personalizada",
    vagas: "Sob análise",
    descricao:
      "Modalidade para propostas específicas que não se enquadram nas cotas principais.",
    beneficios: [
      "Condição analisada individualmente.",
      "Contrato ajustado conforme proposta aprovada.",
      "Exposição proporcional à participação da empresa.",
    ],
  },
];

const dadosIniciais: DadosContrato = {
  empresa: "",
  nomeFantasia: "",
  cnpj: "",
  responsavel: "",
  cpfResponsavel: "",
  cargo: "",
  email: "",
  telefone: "",
  cidade: "Aracaju",
  estado: "SE",
  endereco: "",
  modalidade: modalidadesParceria[0].nome,
  investimento: modalidadesParceria[0].investimento,
  segmento: "",
  instagram: "",
  site: "",
  mensagem: "",
};

function limparNumero(valor: string) {
  return valor.replace(/\D/g, "");
}

function formatarCnpj(valor: string) {
  const numeros = limparNumero(valor).slice(0, 14);

  return numeros
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

function formatarCpf(valor: string) {
  const numeros = limparNumero(valor).slice(0, 11);

  return numeros
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1-$2");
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

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validarCnpj(cnpj: string) {
  const numeros = limparNumero(cnpj);

  if (numeros.length !== 14) return false;
  if (/^(\d)\1{13}$/.test(numeros)) return false;

  function calcularDigito(base: string, pesos: number[]) {
    const soma = base
      .split("")
      .reduce((total, numero, index) => total + Number(numero) * pesos[index], 0);

    const resto = soma % 11;

    return resto < 2 ? 0 : 11 - resto;
  }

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

function formatarDataAtual() {
  return new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function campoOuLinha(valor: string, placeholder = "________________________________") {
  return valor.trim() || placeholder;
}

function CampoTexto({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (valor: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-black uppercase tracking-wide text-slate-600">
        {label}
        {required && <span className="text-red-700"> *</span>}
      </span>

      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 outline-none transition focus:border-red-600 focus:ring-4 focus:ring-red-100 print:border-0 print:bg-transparent print:px-0 print:py-1 print:ring-0"
      />
    </label>
  );
}

function CampoArea({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (valor: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-black uppercase tracking-wide text-slate-600">
        {label}
      </span>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={4}
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 outline-none transition focus:border-red-600 focus:ring-4 focus:ring-red-100 print:border-0 print:bg-transparent print:px-0 print:py-1 print:ring-0"
      />
    </label>
  );
}

function BlocoAssinatura({ titulo }: { titulo: string }) {
  return (
    <div className="border-t border-slate-400 pt-4 text-center">
      <p className="font-black">{titulo}</p>
      <p className="mt-1 text-sm text-slate-600">Assinatura</p>
      <p className="mt-8 text-xs text-slate-500">
        Nome: ______________________________________
      </p>
    </div>
  );
}

export default function ContratoParceiroPage() {
  const [dados, setDados] = useState<DadosContrato>(dadosIniciais);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const modalidade = params.get("modalidade");
    const valor = params.get("valor");

    if (!modalidade && !valor) return;

    const modalidadeEncontrada = modalidadesParceria.find(
      (item) => item.nome === modalidade,
    );

    setDados((estadoAtual) => ({
      ...estadoAtual,
      modalidade: modalidade || estadoAtual.modalidade,
      investimento:
        valor ||
        modalidadeEncontrada?.investimento ||
        estadoAtual.investimento,
    }));
  }, []);

  const modalidadeSelecionada = useMemo(() => {
    return (
      modalidadesParceria.find((item) => item.nome === dados.modalidade) ||
      modalidadesParceria[modalidadesParceria.length - 1]
    );
  }, [dados.modalidade]);

  const contratoPreenchido = useMemo(() => {
    return {
      empresa: campoOuLinha(dados.empresa),
      nomeFantasia: campoOuLinha(dados.nomeFantasia),
      cnpj: campoOuLinha(dados.cnpj),
      responsavel: campoOuLinha(dados.responsavel),
      cpfResponsavel: campoOuLinha(dados.cpfResponsavel),
      cargo: campoOuLinha(dados.cargo),
      email: campoOuLinha(dados.email),
      telefone: campoOuLinha(dados.telefone),
      cidade: campoOuLinha(dados.cidade),
      estado: campoOuLinha(dados.estado),
      endereco: campoOuLinha(dados.endereco),
      modalidade: campoOuLinha(dados.modalidade),
      investimento: campoOuLinha(dados.investimento),
      segmento: campoOuLinha(dados.segmento),
      instagram: campoOuLinha(dados.instagram, "Não informado"),
      site: campoOuLinha(dados.site, "Não informado"),
      mensagem: campoOuLinha(dados.mensagem, "Sem observações adicionais."),
    };
  }, [dados]);

  function atualizarCampo(campo: keyof DadosContrato, valor: string) {
    let valorFinal = valor;

    if (campo === "cnpj") {
      valorFinal = formatarCnpj(valor);
    }

    if (campo === "cpfResponsavel") {
      valorFinal = formatarCpf(valor);
    }

    if (campo === "telefone") {
      valorFinal = formatarTelefone(valor);
    }

    if (campo === "estado") {
      valorFinal = valor.toUpperCase().slice(0, 2);
    }

    setDados((estadoAtual) => ({
      ...estadoAtual,
      [campo]: valorFinal,
    }));
  }

  function atualizarModalidade(nomeModalidade: string) {
    const modalidade = modalidadesParceria.find(
      (item) => item.nome === nomeModalidade,
    );

    setDados((estadoAtual) => ({
      ...estadoAtual,
      modalidade: nomeModalidade,
      investimento: modalidade?.investimento || estadoAtual.investimento,
    }));
  }

  function validarFormulario() {
    if (!dados.empresa.trim()) {
      return "Informe o nome da empresa.";
    }

    if (!validarCnpj(dados.cnpj)) {
      return "Informe um CNPJ válido.";
    }

    if (!dados.responsavel.trim()) {
      return "Informe o nome do responsável.";
    }

    if (!validarEmail(dados.email)) {
      return "Informe um e-mail válido.";
    }

    if (limparNumero(dados.telefone).length < 10) {
      return "Informe um telefone/WhatsApp válido.";
    }

    if (!dados.cidade.trim()) {
      return "Informe a cidade da empresa.";
    }

    if (!dados.estado.trim()) {
      return "Informe o estado.";
    }

    if (!dados.modalidade.trim()) {
      return "Escolha uma modalidade de parceria.";
    }

    if (!dados.investimento.trim()) {
      return "Informe o valor de referência da parceria.";
    }

    return "";
  }

  async function salvarContrato(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const erroValidacao = validarFormulario();

    if (erroValidacao) {
      setErro(erroValidacao);
      setSucesso("");
      return;
    }

    try {
      setErro("");
      setSucesso("");
      setCarregando(true);
      setWhatsappUrl("");

      const observacaoCompleta = [
        dados.mensagem,
        `Categoria da cota: ${modalidadeSelecionada.categoria}`,
        `Vagas/limite: ${modalidadeSelecionada.vagas}`,
        `Descrição: ${modalidadeSelecionada.descricao}`,
        `Benefícios: ${modalidadeSelecionada.beneficios.join(" | ")}`,
      ]
        .filter(Boolean)
        .join("\n\n");

      const resposta = await fetch("/api/parceiros", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          empresa: dados.empresa,
          nomeFantasia: dados.nomeFantasia,
          cnpj: limparNumero(dados.cnpj),
          responsavel: dados.responsavel,
          nomeResponsavel: dados.responsavel,
          cargo: dados.cargo,
          email: dados.email,
          telefone: limparNumero(dados.telefone),
          whatsapp: limparNumero(dados.telefone),
          cidade: dados.cidade,
          estado: dados.estado,
          endereco: dados.endereco,
          modalidade: dados.modalidade,
          segmento: dados.segmento,
          investimento: dados.investimento,
          valorReferencia: dados.investimento,
          instagram: dados.instagram,
          site: dados.site,
          mensagem: observacaoCompleta,
          observacao: observacaoCompleta,
        }),
      });

      const json = (await resposta.json()) as RespostaParceiro;

      if (!resposta.ok || !json.ok) {
        throw new Error(
          json.error ||
            json.detalhe ||
            "Não foi possível registrar o contrato no sistema.",
        );
      }

      setSucesso("Contrato/cadastro registrado com sucesso no sistema.");
      setWhatsappUrl(json.whatsappUrl || "");
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Erro inesperado ao salvar contrato.",
      );
      setSucesso("");
    } finally {
      setCarregando(false);
    }
  }

  function imprimirContrato() {
    window.print();
  }

  return (
    <main className="min-h-screen bg-[#FFF8E7] px-4 py-8 text-slate-950 print:bg-white print:px-0 print:py-0">
      <style>
        {`
          @media print {
            @page {
              size: A4;
              margin: 16mm;
            }

            body {
              background: white !important;
            }

            .print\\:hidden {
              display: none !important;
            }

            .contrato-pagina {
              box-shadow: none !important;
              border: none !important;
              border-radius: 0 !important;
              max-width: none !important;
              padding: 0 !important;
            }

            .quebra-pagina {
              page-break-before: always;
            }

            input,
            textarea,
            select {
              border: none !important;
              box-shadow: none !important;
              background: transparent !important;
            }
          }
        `}
      </style>

      <section className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <Link
            href="/cadastro-parceiro"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-800 shadow-sm transition hover:border-red-200 hover:text-red-700"
          >
            Voltar para cadastro
          </Link>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/parceiros-empresas"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-800 shadow-sm transition hover:border-red-200 hover:text-red-700"
            >
              Ver programa
            </Link>

            <button
              type="button"
              onClick={imprimirContrato}
              className="rounded-xl bg-slate-950 px-6 py-4 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-slate-800"
            >
              Imprimir contrato
            </button>
          </div>
        </div>

        <form onSubmit={salvarContrato}>
          <article className="contrato-pagina rounded-[2rem] bg-white p-6 shadow-xl md:p-10">
            <header className="border-b border-slate-200 pb-6 text-center">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-red-700">
                Ecossistema Hot Dogueres
              </p>

              <h1 className="mt-3 text-3xl font-black uppercase leading-tight text-slate-950 md:text-4xl">
                Contrato de Parceria Empresarial
              </h1>

              <p className="mt-3 text-sm font-semibold text-slate-600">
                Contrato preenchível online, com escolha de cota, valor editável, registro no sistema e impressão opcional.
              </p>
            </header>

            <section className="mt-8 rounded-[2rem] border border-red-100 bg-red-50 p-5 print:hidden">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-700">
                Preenchimento online
              </p>

              <h2 className="mt-2 text-2xl font-black text-slate-950">
                Escolha a modalidade e preencha os dados da empresa.
              </h2>

              <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-700">
                Ao escolher uma cota, o valor de referência será preenchido automaticamente, mas poderá ser ajustado manualmente conforme a negociação.
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-xl font-black text-slate-950">
                1. Dados da empresa parceira
              </h2>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <CampoTexto
                  label="Razão social / Empresa"
                  value={dados.empresa}
                  onChange={(valor) => atualizarCampo("empresa", valor)}
                  placeholder="Nome da empresa"
                  required
                />

                <CampoTexto
                  label="Nome fantasia"
                  value={dados.nomeFantasia}
                  onChange={(valor) => atualizarCampo("nomeFantasia", valor)}
                  placeholder="Nome fantasia"
                />

                <CampoTexto
                  label="CNPJ"
                  value={dados.cnpj}
                  onChange={(valor) => atualizarCampo("cnpj", valor)}
                  placeholder="00.000.000/0000-00"
                  required
                />

                <CampoTexto
                  label="Segmento"
                  value={dados.segmento}
                  onChange={(valor) => atualizarCampo("segmento", valor)}
                  placeholder="Ex.: alimentação, pet, educação, água mineral..."
                />

                <CampoTexto
                  label="Endereço"
                  value={dados.endereco}
                  onChange={(valor) => atualizarCampo("endereco", valor)}
                  placeholder="Endereço completo"
                />

                <div className="grid gap-4 sm:grid-cols-[1fr_90px]">
                  <CampoTexto
                    label="Cidade"
                    value={dados.cidade}
                    onChange={(valor) => atualizarCampo("cidade", valor)}
                    placeholder="Aracaju"
                    required
                  />

                  <CampoTexto
                    label="UF"
                    value={dados.estado}
                    onChange={(valor) => atualizarCampo("estado", valor)}
                    placeholder="SE"
                    required
                  />
                </div>
              </div>
            </section>

            <section className="mt-8">
              <h2 className="text-xl font-black text-slate-950">
                2. Responsável pela parceria
              </h2>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <CampoTexto
                  label="Nome do responsável"
                  value={dados.responsavel}
                  onChange={(valor) => atualizarCampo("responsavel", valor)}
                  placeholder="Nome completo"
                  required
                />

                <CampoTexto
                  label="CPF do responsável"
                  value={dados.cpfResponsavel}
                  onChange={(valor) => atualizarCampo("cpfResponsavel", valor)}
                  placeholder="000.000.000-00"
                />

                <CampoTexto
                  label="Cargo"
                  value={dados.cargo}
                  onChange={(valor) => atualizarCampo("cargo", valor)}
                  placeholder="Ex.: Sócio, gerente, marketing..."
                />

                <CampoTexto
                  label="E-mail"
                  value={dados.email}
                  onChange={(valor) => atualizarCampo("email", valor)}
                  placeholder="empresa@email.com"
                  type="email"
                  required
                />

                <CampoTexto
                  label="Telefone / WhatsApp"
                  value={dados.telefone}
                  onChange={(valor) => atualizarCampo("telefone", valor)}
                  placeholder="(79) 99999-9999"
                  required
                />

                <CampoTexto
                  label="Instagram"
                  value={dados.instagram}
                  onChange={(valor) => atualizarCampo("instagram", valor)}
                  placeholder="@empresa"
                />

                <CampoTexto
                  label="Site"
                  value={dados.site}
                  onChange={(valor) => atualizarCampo("site", valor)}
                  placeholder="https://..."
                />
              </div>
            </section>

            <section className="mt-8">
              <h2 className="text-xl font-black text-slate-950">
                3. Modalidade contratada
              </h2>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-black uppercase tracking-wide text-slate-600">
                    Modalidade *
                  </span>

                  <select
                    value={dados.modalidade}
                    onChange={(event) => atualizarModalidade(event.target.value)}
                    required
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 outline-none transition focus:border-red-600 focus:ring-4 focus:ring-red-100 print:border-0 print:bg-transparent print:px-0 print:py-1 print:ring-0"
                  >
                    {modalidadesParceria.map((modalidade) => (
                      <option key={modalidade.nome} value={modalidade.nome}>
                        {modalidade.nome}
                      </option>
                    ))}
                  </select>
                </label>

                <CampoTexto
                  label="Valor de referência editável"
                  value={dados.investimento}
                  onChange={(valor) => atualizarCampo("investimento", valor)}
                  placeholder="Informe o valor negociado"
                  required
                />
              </div>

              <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-amber-800">
                  Resumo da cota selecionada
                </p>

                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-xs font-black uppercase text-slate-500">
                      Categoria
                    </p>
                    <p className="mt-1 font-black text-slate-950">
                      {modalidadeSelecionada.categoria}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase text-slate-500">
                      Vagas
                    </p>
                    <p className="mt-1 font-black text-slate-950">
                      {modalidadeSelecionada.vagas}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase text-slate-500">
                      Referência
                    </p>
                    <p className="mt-1 font-black text-slate-950">
                      {modalidadeSelecionada.investimento}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm font-semibold leading-relaxed text-slate-700">
                  {modalidadeSelecionada.descricao}
                </p>

                <ul className="mt-4 grid gap-2 md:grid-cols-2">
                  {modalidadeSelecionada.beneficios.map((beneficio) => (
                    <li
                      key={beneficio}
                      className="flex gap-2 text-sm font-semibold leading-relaxed text-slate-700"
                    >
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-[10px] font-black text-green-800">
                        ✓
                      </span>
                      {beneficio}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <CampoArea
                  label="Mensagem / observações"
                  value={dados.mensagem}
                  onChange={(valor) => atualizarCampo("mensagem", valor)}
                  placeholder="Observações sobre a parceria, negociação, permuta, evento ou condição especial..."
                />
              </div>
            </section>

            <section className="mt-10 space-y-5 text-sm leading-relaxed text-slate-800 md:text-base">
              <p>
                Pelo presente instrumento particular, de um lado, o{" "}
                <strong>Ecossistema Hot Dogueres</strong>, responsável pela
                organização de ações, projetos, eventos e campanhas solidárias,
                e, de outro lado, a empresa parceira identificada abaixo,
                resolvem firmar o presente contrato de parceria empresarial.
              </p>

              <div className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-2">
                <div>
                  <p className="text-xs font-black uppercase tracking-wide text-slate-500">
                    Empresa parceira
                  </p>

                  <p className="mt-2 font-bold">
                    Razão social: {contratoPreenchido.empresa}
                  </p>

                  <p className="mt-2 font-bold">
                    Nome fantasia: {contratoPreenchido.nomeFantasia}
                  </p>

                  <p className="mt-2 font-bold">
                    CNPJ: {contratoPreenchido.cnpj}
                  </p>

                  <p className="mt-2 font-bold">
                    Segmento: {contratoPreenchido.segmento}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-black uppercase tracking-wide text-slate-500">
                    Responsável
                  </p>

                  <p className="mt-2 font-bold">
                    Nome: {contratoPreenchido.responsavel}
                  </p>

                  <p className="mt-2 font-bold">
                    CPF: {contratoPreenchido.cpfResponsavel}
                  </p>

                  <p className="mt-2 font-bold">
                    Cargo: {contratoPreenchido.cargo}
                  </p>

                  <p className="mt-2 font-bold">
                    Contato: {contratoPreenchido.telefone} /{" "}
                    {contratoPreenchido.email}
                  </p>
                </div>
              </div>

              <h2 className="pt-4 text-xl font-black text-slate-950">
                4. Objeto da parceria
              </h2>

              <p>
                O presente contrato tem por objeto a participação da empresa no
                Programa de Parcerias Empresariais do Ecossistema Hot Dogueres,
                podendo envolver apoio institucional, presença em campanhas,
                eventos, ações sociais, projetos educacionais, ambientais, de
                proteção animal, culturais, fornecimento por permuta e demais
                iniciativas vinculadas ao ecossistema.
              </p>

              <h2 className="pt-4 text-xl font-black text-slate-950">
                5. Condição comercial
              </h2>

              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <p>
                  <strong>Modalidade:</strong> {contratoPreenchido.modalidade}
                </p>

                <p className="mt-2">
                  <strong>Categoria:</strong> {modalidadeSelecionada.categoria}
                </p>

                <p className="mt-2">
                  <strong>Vagas / limite:</strong> {modalidadeSelecionada.vagas}
                </p>

                <p className="mt-2">
                  <strong>Valor de referência contratado:</strong>{" "}
                  {contratoPreenchido.investimento}
                </p>

                <p className="mt-2">
                  <strong>Vencimento mensal:</strong> até o dia 5 de cada mês,
                  quando aplicável.
                </p>
              </div>

              <h2 className="pt-4 text-xl font-black text-slate-950">
                6. Benefícios e participação da empresa
              </h2>

              <p>{modalidadeSelecionada.descricao}</p>

              <ul className="space-y-2 rounded-2xl border border-slate-200 bg-white p-5">
                {modalidadeSelecionada.beneficios.map((beneficio) => (
                  <li key={beneficio}>
                    <strong>•</strong> {beneficio}
                  </li>
                ))}
              </ul>

              <h2 className="pt-4 text-xl font-black text-slate-950">
                7. Sistema de cobrança
              </h2>

              <p>
                A cobrança da parceria poderá ser integrada ao sistema do
                Ecossistema Hot Dogueres, incluindo emissão de cobrança,
                acompanhamento financeiro, histórico de pagamentos, registro de
                pontuação e, quando disponível, cobrança recorrente por meio do
                Mercado Pago ou outro meio oficialmente adotado.
              </p>

              <h2 className="pt-4 text-xl font-black text-slate-950">
                8. Pontuação no Ranking do Bem
              </h2>

              <p>
                A empresa parceira poderá acumular pontos no Ranking do Bem
                conforme sua modalidade, pagamentos aprovados, participação em
                ações, presença em eventos, ativações, doações, permutas e demais
                critérios validados pela equipe Hot Dogueres. As cotas de
                alimentação, ração, permuta e Projeto Revela poderão possuir
                pesos diferentes de pontuação.
              </p>

              <h2 className="pt-4 text-xl font-black text-slate-950">
                9. Atrasos, regularização e cancelamento
              </h2>

              <p>
                O pagamento mensal deverá ser realizado até o dia 5 de cada mês,
                quando aplicável. Em caso de atraso, a empresa poderá ser
                notificada para regularização. Caso o pagamento não seja
                regularizado ou negociado até o dia 25 do respectivo mês, a
                parceria poderá ser suspensa ou cancelada.
              </p>

              <h2 className="pt-4 text-xl font-black text-slate-950">
                10. Exposição da marca
              </h2>

              <p>
                A exposição da marca da empresa parceira poderá ocorrer em
                páginas do site, materiais institucionais, ações públicas,
                eventos, campanhas e áreas de patrocinadores, respeitando a
                modalidade contratada, disponibilidade, ordem de formalização,
                pagamento e critérios comerciais do programa.
              </p>

              <h2 className="pt-4 text-xl font-black text-slate-950">
                11. Permutas e valores sujeitos a reajuste
              </h2>

              <p>
                Nas modalidades de permuta anual ou permuta para grandes eventos,
                os valores, quantidades e obrigações poderão ser definidos
                conforme demanda real, disponibilidade de mercado, reajustes de
                fornecedores e necessidades operacionais de cada ação ou evento.
              </p>

              <h2 className="pt-4 text-xl font-black text-slate-950">
                12. Observações da empresa
              </h2>

              <p>{contratoPreenchido.mensagem}</p>

              <div className="quebra-pagina grid gap-8 pt-12 md:grid-cols-2">
                <BlocoAssinatura titulo="Ecossistema Hot Dogueres" />
                <BlocoAssinatura titulo="Empresa Parceira" />
              </div>

              <p className="pt-8 text-center text-sm font-semibold text-slate-600">
                {contratoPreenchido.cidade}/{contratoPreenchido.estado},{" "}
                {formatarDataAtual()}.
              </p>
            </section>

            {erro && (
              <div className="mt-8 rounded-2xl bg-red-50 p-4 text-sm font-black text-red-700 ring-1 ring-red-100 print:hidden">
                {erro}
              </div>
            )}

            {sucesso && (
              <div className="mt-8 rounded-2xl bg-emerald-50 p-4 text-sm font-black text-emerald-800 ring-1 ring-emerald-100 print:hidden">
                {sucesso}
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row print:hidden">
              <button
                type="submit"
                disabled={carregando}
                className="inline-flex flex-1 items-center justify-center rounded-xl bg-red-700 px-6 py-4 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-red-800 disabled:cursor-not-allowed disabled:bg-red-300"
              >
                {carregando ? "Salvando..." : "Salvar contrato online"}
              </button>

              <button
                type="button"
                onClick={imprimirContrato}
                className="inline-flex flex-1 items-center justify-center rounded-xl bg-slate-950 px-6 py-4 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-slate-800"
              >
                Imprimir preenchido
              </button>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center rounded-xl bg-emerald-600 px-6 py-4 text-center text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-emerald-700"
                >
                  Enviar no WhatsApp
                </a>
              )}
            </div>
          </article>
        </form>
      </section>
    </main>
  );
}
