"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";

type DadosFormularioParceiro = {
  empresa: string;
  cnpj: string;
  responsavel: string;
  cargo: string;
  email: string;
  telefone: string;
  cidade: string;
  modalidade: string;
  investimento: string;
  mensagem: string;
};

const WHATSAPP_HOT_DOGUERES = "5579981314109";

const modalidades = [
  "Parceiro Anual — Alimentação",
  "Patrocínio Especial — Alimentação",
  "Vaga por Pontos — Alimentação",
  "Parceiro Anual — Alimentação Animal",
  "Patrocínio Especial — Alimentação Animal",
  "Vaga por Pontos — Alimentação Animal",
  "Parceiros por Permuta",
  "Patrocínio por Evento",
  "Outra modalidade",
];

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

function montarMensagemWhatsApp(dados: DadosFormularioParceiro) {
  return [
    "Olá! Tenho interesse no Programa de Parcerias Empresariais Hot Dogueres.",
    "",
    `Empresa: ${dados.empresa}`,
    `CNPJ: ${dados.cnpj}`,
    `Responsável: ${dados.responsavel}`,
    `Cargo: ${dados.cargo || "Não informado"}`,
    `E-mail: ${dados.email}`,
    `Telefone/WhatsApp: ${dados.telefone}`,
    `Cidade: ${dados.cidade}`,
    "",
    `Modalidade de interesse: ${dados.modalidade}`,
    `Investimento/valor de referência: ${dados.investimento || "A definir"}`,
    "",
    `Mensagem: ${dados.mensagem || "Quero conversar sobre a parceria."}`,
  ].join("\n");
}

export default function FormularioCadastroParceiro() {
  const [dados, setDados] = useState<DadosFormularioParceiro>({
    empresa: "",
    cnpj: "",
    responsavel: "",
    cargo: "",
    email: "",
    telefone: "",
    cidade: "Aracaju/SE",
    modalidade: "Parceiro Anual — Alimentação",
    investimento: "R$ 10.000/mês",
    mensagem: "",
  });

  const [erro, setErro] = useState("");
  const [enviado, setEnviado] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const modalidade = params.get("modalidade");
    const valor = params.get("valor");

    setDados((estadoAtual) => ({
      ...estadoAtual,
      modalidade: modalidade || estadoAtual.modalidade,
      investimento: valor || estadoAtual.investimento,
    }));
  }, []);

  const linkContrato = useMemo(() => {
    const params = new URLSearchParams({
      modalidade: dados.modalidade,
      valor: dados.investimento || "A definir",
    });

    return `/contrato-parceiro?${params.toString()}`;
  }, [dados.modalidade, dados.investimento]);

  const linkWhatsApp = useMemo(() => {
    const mensagem = encodeURIComponent(montarMensagemWhatsApp(dados));

    return `https://wa.me/${WHATSAPP_HOTDOGUERES_CORRIGIDO()}?text=${mensagem}`;
  }, [dados]);

  function atualizarCampo(campo: keyof DadosFormularioParceiro, valor: string) {
    let valorFinal = valor;

    if (campo === "cnpj") {
      valorFinal = formatarCnpj(valor);
    }

    if (campo === "telefone") {
      valorFinal = formatarTelefone(valor);
    }

    setDados((estadoAtual) => ({
      ...estadoAtual,
      [campo]: valorFinal,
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

    if (!dados.modalidade.trim()) {
      return "Escolha uma modalidade de parceria.";
    }

    return "";
  }

  function enviarFormulario(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const erroValidacao = validarFormulario();

    if (erroValidacao) {
      setErro(erroValidacao);
      setEnviado(false);
      return;
    }

    setErro("");
    setEnviado(true);

    window.open(linkWhatsApp, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-9">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <span className="inline-flex rounded-full bg-red-50 px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-red-800 ring-1 ring-red-100">
            Cadastro empresarial
          </span>

          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-950 md:text-4xl">
            Envie os dados da sua empresa.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
            Preencha as informações para iniciar a conversa sobre a parceria. O
            envio será feito pelo WhatsApp oficial da Hot Dogueres com todos os
            dados organizados.
          </p>

          <div className="mt-6 rounded-3xl bg-[#FFF8E7] p-5">
            <p className="text-sm font-black uppercase tracking-wide text-red-700">
              Próximo passo
            </p>

            <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-700">
              Após o envio, a equipe poderá avaliar a modalidade, disponibilidade
              de vaga, contrato, pagamento, emissão de nota fiscal e ativação da
              empresa no programa.
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link
              href={linkContrato}
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-center text-sm font-black text-slate-800 transition hover:bg-slate-50"
            >
              Ver contrato para impressão
            </Link>

            <Link
              href="/parceiros-empresas#planos"
              className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-center text-sm font-black text-white transition hover:bg-slate-800"
            >
              Rever modalidades
            </Link>
          </div>
        </div>

        <form onSubmit={enviarFormulario} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-xs font-black uppercase tracking-wide text-slate-600">
                Empresa *
              </span>
              <input
                value={dados.empresa}
                onChange={(event) => atualizarCampo("empresa", event.target.value)}
                placeholder="Nome fantasia ou razão social"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100"
              />
            </label>

            <label className="block">
              <span className="text-xs font-black uppercase tracking-wide text-slate-600">
                CNPJ *
              </span>
              <input
                value={dados.cnpj}
                onChange={(event) => atualizarCampo("cnpj", event.target.value)}
                placeholder="00.000.000/0000-00"
                inputMode="numeric"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100"
              />
            </label>

            <label className="block">
              <span className="text-xs font-black uppercase tracking-wide text-slate-600">
                Responsável *
              </span>
              <input
                value={dados.responsavel}
                onChange={(event) =>
                  atualizarCampo("responsavel", event.target.value)
                }
                placeholder="Nome do responsável"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100"
              />
            </label>

            <label className="block">
              <span className="text-xs font-black uppercase tracking-wide text-slate-600">
                Cargo
              </span>
              <input
                value={dados.cargo}
                onChange={(event) => atualizarCampo("cargo", event.target.value)}
                placeholder="Ex.: Sócio, gerente, marketing..."
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100"
              />
            </label>

            <label className="block">
              <span className="text-xs font-black uppercase tracking-wide text-slate-600">
                E-mail *
              </span>
              <input
                type="email"
                value={dados.email}
                onChange={(event) => atualizarCampo("email", event.target.value)}
                placeholder="empresa@email.com"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100"
              />
            </label>

            <label className="block">
              <span className="text-xs font-black uppercase tracking-wide text-slate-600">
                WhatsApp *
              </span>
              <input
                value={dados.telefone}
                onChange={(event) =>
                  atualizarCampo("telefone", event.target.value)
                }
                placeholder="(79) 99999-9999"
                inputMode="tel"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100"
              />
            </label>

            <label className="block">
              <span className="text-xs font-black uppercase tracking-wide text-slate-600">
                Cidade *
              </span>
              <input
                value={dados.cidade}
                onChange={(event) => atualizarCampo("cidade", event.target.value)}
                placeholder="Aracaju/SE"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100"
              />
            </label>

            <label className="block">
              <span className="text-xs font-black uppercase tracking-wide text-slate-600">
                Modalidade *
              </span>
              <select
                value={dados.modalidade}
                onChange={(event) =>
                  atualizarCampo("modalidade", event.target.value)
                }
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100"
              >
                {modalidades.map((modalidade) => (
                  <option key={modalidade} value={modalidade}>
                    {modalidade}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-black uppercase tracking-wide text-slate-600">
              Investimento / referência
            </span>
            <input
              value={dados.investimento}
              onChange={(event) =>
                atualizarCampo("investimento", event.target.value)
              }
              placeholder="Ex.: R$ 10.000/mês"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100"
            />
          </label>

          <label className="block">
            <span className="text-xs font-black uppercase tracking-wide text-slate-600">
              Mensagem
            </span>
            <textarea
              value={dados.mensagem}
              onChange={(event) => atualizarCampo("mensagem", event.target.value)}
              rows={4}
              placeholder="Conte o que sua empresa deseja apoiar ou pergunte algo sobre o programa."
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-950 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100"
            />
          </label>

          {erro && (
            <div className="rounded-2xl bg-red-50 p-4 text-sm font-black text-red-700 ring-1 ring-red-100">
              {erro}
            </div>
          )}

          {enviado && (
            <div className="rounded-2xl bg-emerald-50 p-4 text-sm font-black text-emerald-800 ring-1 ring-emerald-100">
              Dados preparados. O WhatsApp foi aberto para envio.
            </div>
          )}

          <button
            type="submit"
            className="flex w-full justify-center rounded-xl bg-red-700 px-6 py-4 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-red-800"
          >
            Enviar interesse pelo WhatsApp
          </button>

          <p className="text-center text-xs font-bold leading-relaxed text-slate-500">
            Este envio não formaliza a parceria automaticamente. A parceria
            depende de análise, contrato e confirmação das condições comerciais.
          </p>
        </form>
      </div>
    </section>
  );
}

function WHATSAPP_HOTDOGUERES_CORRIGIDO() {
  return WHATSAPP_HOT_DOGUERES;
}
