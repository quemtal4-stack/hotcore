"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import AdminHeader from "../AdminHeader";

type ModalidadeParceria = "cota_fixa" | "permuta_anual" | "permuta_grande_evento";

type OpcaoPermuta =
  | "agua"
  | "alimentos"
  | "bebidas"
  | "estrutura"
  | "divulgacao"
  | "servicos"
  | "brindes"
  | "outra";

type CotaParceria = {
  id: string;
  nome: string;
  modalidade: ModalidadeParceria;
  opcaoPermuta?: OpcaoPermuta;
  valorReferencia: number;
  valorEditavel: boolean;
  descricao: string;
  ativa: boolean;
};

const modalidadesLabels: Record<ModalidadeParceria, string> = {
  cota_fixa: "Cota fixa",
  permuta_anual: "Permuta anual",
  permuta_grande_evento: "Permuta por grande evento",
};

const opcoesPermutaLabels: Record<OpcaoPermuta, string> = {
  agua: "Água anual",
  alimentos: "Alimentos",
  bebidas: "Bebidas",
  estrutura: "Estrutura para evento",
  divulgacao: "Divulgação",
  servicos: "Serviços",
  brindes: "Brindes",
  outra: "Outra permuta",
};

const cotasIniciais: CotaParceria[] = [
  {
    id: "cota-alimentacao-10000",
    nome: "Cota Alimentação",
    modalidade: "cota_fixa",
    valorReferencia: 10000,
    valorEditavel: false,
    descricao:
      "Cota fixa de R$ 10.000,00 destinada ao apoio direto das campanhas de alimentação e impacto social.",
    ativa: true,
  },
  {
    id: "permuta-agua-anual",
    nome: "Permuta Água Anual",
    modalidade: "permuta_anual",
    opcaoPermuta: "agua",
    valorReferencia: 0,
    valorEditavel: true,
    descricao:
      "Permuta anual para fornecimento de água em ações, eventos e campanhas oficiais da Hot Dogueres.",
    ativa: true,
  },
  {
    id: "permuta-grande-evento",
    nome: "Permuta por Grande Evento",
    modalidade: "permuta_grande_evento",
    opcaoPermuta: "estrutura",
    valorReferencia: 0,
    valorEditavel: true,
    descricao:
      "Permuta específica para grandes eventos, podendo envolver estrutura, bebidas, serviços, divulgação ou brindes.",
    ativa: true,
  },
];

function formatarMoeda(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function gerarId(nome: string) {
  return nome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function AdminCotasParceriasPage() {
  const [cotas, setCotas] = useState<CotaParceria[]>(cotasIniciais);

  const [nome, setNome] = useState("");
  const [modalidade, setModalidade] =
    useState<ModalidadeParceria>("cota_fixa");
  const [opcaoPermuta, setOpcaoPermuta] = useState<OpcaoPermuta>("agua");
  const [valorReferencia, setValorReferencia] = useState("10000");
  const [valorEditavel, setValorEditavel] = useState(false);
  const [descricao, setDescricao] = useState("");

  const mostraOpcoesPermuta =
    modalidade === "permuta_anual" ||
    modalidade === "permuta_grande_evento";

  const valorNumerico = useMemo(() => {
    const valor = Number(
      valorReferencia
        .replace(/\./g, "")
        .replace(",", ".")
        .replace(/[^\d.]/g, ""),
    );

    return Number.isFinite(valor) ? valor : 0;
  }, [valorReferencia]);

  function preencherModeloCotaAlimentacao() {
    setNome("Cota Alimentação");
    setModalidade("cota_fixa");
    setValorReferencia("10000");
    setValorEditavel(false);
    setDescricao(
      "Cota fixa de R$ 10.000,00 destinada ao apoio direto das campanhas de alimentação e impacto social.",
    );
  }

  function preencherModeloAguaAnual() {
    setNome("Permuta Água Anual");
    setModalidade("permuta_anual");
    setOpcaoPermuta("agua");
    setValorReferencia("0");
    setValorEditavel(true);
    setDescricao(
      "Permuta anual para fornecimento de água em ações, eventos e campanhas oficiais da Hot Dogueres.",
    );
  }

  function preencherModeloGrandeEvento() {
    setNome("Permuta por Grande Evento");
    setModalidade("permuta_grande_evento");
    setOpcaoPermuta("estrutura");
    setValorReferencia("0");
    setValorEditavel(true);
    setDescricao(
      "Permuta específica para grandes eventos, podendo envolver estrutura, bebidas, serviços, divulgação ou brindes.",
    );
  }

  function limparFormulario() {
    setNome("");
    setModalidade("cota_fixa");
    setOpcaoPermuta("agua");
    setValorReferencia("10000");
    setValorEditavel(false);
    setDescricao("");
  }

  function adicionarCota() {
    if (!nome.trim()) {
      alert("Informe o nome da cota ou permuta.");
      return;
    }

    const novaCota: CotaParceria = {
      id: `${gerarId(nome)}-${Date.now()}`,
      nome: nome.trim(),
      modalidade,
      opcaoPermuta: mostraOpcoesPermuta ? opcaoPermuta : undefined,
      valorReferencia: valorNumerico,
      valorEditavel,
      descricao:
        descricao.trim() ||
        "Modalidade de parceria cadastrada para uso no contrato e no formulário de cadastro de parceiro.",
      ativa: true,
    };

    setCotas((cotasAtuais) => [novaCota, ...cotasAtuais]);
    limparFormulario();
  }

  function alternarStatus(id: string) {
    setCotas((cotasAtuais) =>
      cotasAtuais.map((cota) =>
        cota.id === id ? { ...cota, ativa: !cota.ativa } : cota,
      ),
    );
  }

  function removerCota(id: string) {
    const confirmar = window.confirm(
      "Deseja remover esta modalidade da lista desta tela?",
    );

    if (!confirmar) return;

    setCotas((cotasAtuais) => cotasAtuais.filter((cota) => cota.id !== id));
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 via-yellow-50 to-orange-50 px-4 py-6 text-gray-950 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <AdminHeader
          titulo="Cotas e Permutas"
          subtitulo="Configure as modalidades que serão usadas no cadastro de parceiros e no contrato."
        />

        <section className="grid gap-4 md:grid-cols-3">
          <button
            type="button"
            onClick={preencherModeloCotaAlimentacao}
            className="rounded-[2rem] bg-white p-5 text-left shadow-lg ring-1 ring-red-100 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <p className="text-xs font-black uppercase tracking-[0.25em] text-red-700">
              Modelo fixo
            </p>
            <h2 className="mt-2 text-xl font-black">Cota Alimentação</h2>
            <p className="mt-2 text-sm font-bold text-gray-600">
              Valor padrão de {formatarMoeda(10000)} para campanhas de
              alimentação.
            </p>
          </button>

          <button
            type="button"
            onClick={preencherModeloAguaAnual}
            className="rounded-[2rem] bg-white p-5 text-left shadow-lg ring-1 ring-blue-100 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <p className="text-xs font-black uppercase tracking-[0.25em] text-blue-700">
              Permuta anual
            </p>
            <h2 className="mt-2 text-xl font-black">Água anual</h2>
            <p className="mt-2 text-sm font-bold text-gray-600">
              Modelo com valor de referência editável para contrato.
            </p>
          </button>

          <button
            type="button"
            onClick={preencherModeloGrandeEvento}
            className="rounded-[2rem] bg-white p-5 text-left shadow-lg ring-1 ring-yellow-200 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <p className="text-xs font-black uppercase tracking-[0.25em] text-yellow-700">
              Grande evento
            </p>
            <h2 className="mt-2 text-xl font-black">Permuta especial</h2>
            <p className="mt-2 text-sm font-bold text-gray-600">
              Para estrutura, bebidas, divulgação, serviços ou brindes.
            </p>
          </button>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.35fr]">
          <div className="rounded-[2rem] bg-white p-6 shadow-xl">
            <div className="mb-5">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-red-700">
                Nova modalidade
              </p>
              <h2 className="mt-2 text-2xl font-black">
                Cadastro de cota ou permuta
              </h2>
              <p className="mt-2 text-sm font-bold leading-relaxed text-gray-600">
                Use esta tela para organizar as opções que depois entram no
                cadastro do parceiro e no contrato.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-black">Nome da modalidade</span>
                <input
                  value={nome}
                  onChange={(event) => setNome(event.target.value)}
                  placeholder="Ex.: Cota Alimentação, Permuta Água Anual..."
                  className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none transition focus:border-red-500 focus:bg-white"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-black">Modalidade</span>
                <select
                  value={modalidade}
                  onChange={(event) => {
                    const novaModalidade = event.target
                      .value as ModalidadeParceria;

                    setModalidade(novaModalidade);

                    if (novaModalidade === "cota_fixa") {
                      setValorEditavel(false);
                      setValorReferencia("10000");
                    } else {
                      setValorEditavel(true);
                      setValorReferencia("0");
                    }
                  }}
                  className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-black outline-none transition focus:border-red-500 focus:bg-white"
                >
                  <option value="cota_fixa">Cota fixa</option>
                  <option value="permuta_anual">Permuta anual</option>
                  <option value="permuta_grande_evento">
                    Permuta por grande evento
                  </option>
                </select>
              </label>

              {mostraOpcoesPermuta && (
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-black">
                    Opção da permuta
                  </span>
                  <select
                    value={opcaoPermuta}
                    onChange={(event) =>
                      setOpcaoPermuta(event.target.value as OpcaoPermuta)
                    }
                    className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-black outline-none transition focus:border-red-500 focus:bg-white"
                  >
                    <option value="agua">Água anual</option>
                    <option value="alimentos">Alimentos</option>
                    <option value="bebidas">Bebidas</option>
                    <option value="estrutura">Estrutura para evento</option>
                    <option value="divulgacao">Divulgação</option>
                    <option value="servicos">Serviços</option>
                    <option value="brindes">Brindes</option>
                    <option value="outra">Outra permuta</option>
                  </select>
                </label>
              )}

              <div className="grid gap-4 md:grid-cols-[1fr_auto]">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-black">
                    Valor de referência
                  </span>
                  <input
                    value={valorReferencia}
                    onChange={(event) => setValorReferencia(event.target.value)}
                    disabled={!valorEditavel && modalidade === "cota_fixa"}
                    placeholder="10000"
                    className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none transition focus:border-red-500 focus:bg-white disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500"
                  />
                </label>

                <label className="flex items-end">
                  <span className="flex h-[46px] items-center gap-2 rounded-2xl bg-gray-100 px-4 text-sm font-black">
                    <input
                      type="checkbox"
                      checked={valorEditavel}
                      onChange={(event) =>
                        setValorEditavel(event.target.checked)
                      }
                      className="h-4 w-4 accent-red-600"
                    />
                    Editável
                  </span>
                </label>
              </div>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-black">Descrição</span>
                <textarea
                  value={descricao}
                  onChange={(event) => setDescricao(event.target.value)}
                  rows={5}
                  placeholder="Descreva como essa modalidade aparecerá no contrato..."
                  className="resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold outline-none transition focus:border-red-500 focus:bg-white"
                />
              </label>

              <div className="rounded-2xl bg-yellow-50 p-4 ring-1 ring-yellow-200">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-700">
                  Prévia para contrato
                </p>
                <p className="mt-2 text-sm font-bold leading-relaxed text-gray-700">
                  Modalidade:{" "}
                  <strong>{modalidadesLabels[modalidade]}</strong>
                  {mostraOpcoesPermuta && (
                    <>
                      {" "}
                      — Opção:{" "}
                      <strong>{opcoesPermutaLabels[opcaoPermuta]}</strong>
                    </>
                  )}
                  . Valor de referência:{" "}
                  <strong>{formatarMoeda(valorNumerico)}</strong>.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={adicionarCota}
                  className="rounded-full bg-red-600 px-6 py-3 text-sm font-black text-white shadow-lg transition hover:bg-red-700"
                >
                  Adicionar modalidade
                </button>

                <button
                  type="button"
                  onClick={limparFormulario}
                  className="rounded-full bg-gray-950 px-6 py-3 text-sm font-black text-white shadow-lg transition hover:bg-gray-800"
                >
                  Limpar
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-xl">
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.25em] text-red-700">
                  Modalidades cadastradas
                </p>
                <h2 className="mt-2 text-2xl font-black">
                  Cotas e permutas disponíveis
                </h2>
                <p className="mt-2 text-sm font-bold text-gray-600">
                  Esta lista serve como base visual para integrar com o cadastro
                  de parceiro e o contrato.
                </p>
              </div>

              <Link
                href="/cadastro-parceiro"
                className="rounded-full bg-yellow-300 px-5 py-3 text-center text-sm font-black text-gray-950 shadow-md transition hover:bg-yellow-400"
              >
                Ver cadastro parceiro
              </Link>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200">
              <div className="max-h-[620px] overflow-auto">
                <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                  <thead className="sticky top-0 z-10 bg-gray-950 text-white">
                    <tr>
                      <th className="px-4 py-3 font-black">Nome</th>
                      <th className="px-4 py-3 font-black">Modalidade</th>
                      <th className="px-4 py-3 font-black">Opção</th>
                      <th className="px-4 py-3 font-black">Valor ref.</th>
                      <th className="px-4 py-3 font-black">Status</th>
                      <th className="px-4 py-3 font-black">Ações</th>
                    </tr>
                  </thead>

                  <tbody>
                    {cotas.map((cota) => (
                      <tr
                        key={cota.id}
                        className="border-t border-gray-200 bg-white align-top transition hover:bg-red-50/50"
                      >
                        <td className="px-4 py-4">
                          <p className="font-black text-gray-950">
                            {cota.nome}
                          </p>
                          <p className="mt-1 max-w-xs text-xs font-bold leading-relaxed text-gray-500">
                            {cota.descricao}
                          </p>
                        </td>

                        <td className="px-4 py-4 font-bold">
                          {modalidadesLabels[cota.modalidade]}
                        </td>

                        <td className="px-4 py-4 font-bold">
                          {cota.opcaoPermuta
                            ? opcoesPermutaLabels[cota.opcaoPermuta]
                            : "Não se aplica"}
                        </td>

                        <td className="px-4 py-4">
                          <p className="font-black">
                            {formatarMoeda(cota.valorReferencia)}
                          </p>
                          <p className="mt-1 text-xs font-bold text-gray-500">
                            {cota.valorEditavel
                              ? "Editável no contrato"
                              : "Valor fixo"}
                          </p>
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-black ${
                              cota.ativa
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {cota.ativa ? "Ativa" : "Inativa"}
                          </span>
                        </td>

                        <td className="px-4 py-4">
                          <div className="flex flex-col gap-2">
                            <button
                              type="button"
                              onClick={() => alternarStatus(cota.id)}
                              className="rounded-full bg-gray-950 px-4 py-2 text-xs font-black text-white transition hover:bg-red-700"
                            >
                              {cota.ativa ? "Desativar" : "Ativar"}
                            </button>

                            <button
                              type="button"
                              onClick={() => removerCota(cota.id)}
                              className="rounded-full bg-red-100 px-4 py-2 text-xs font-black text-red-700 transition hover:bg-red-600 hover:text-white"
                            >
                              Remover
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {cotas.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-4 py-10 text-center text-sm font-black text-gray-500"
                        >
                          Nenhuma modalidade cadastrada.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-red-50 p-4 ring-1 ring-red-100">
              <p className="text-sm font-black text-red-700">
                Próximo passo técnico:
              </p>
              <p className="mt-1 text-sm font-bold leading-relaxed text-gray-700">
                Depois desta página, o próximo arquivo a ajustar é o cadastro do
                parceiro para carregar as opções de modalidade, permitir o valor
                de referência editável nas permutas e mandar esses dados para o
                contrato.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
