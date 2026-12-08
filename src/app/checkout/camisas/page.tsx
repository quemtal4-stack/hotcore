"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";

const VALOR_MEMBRO = 69.9;
const VALOR_NAO_MEMBRO_PADRAO = 79.9;
const PRAZO_ENVIO_DIAS = 15;

const TAMANHOS = ["PP", "P", "M", "G", "GG", "XG"];

function formatarMoeda(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function normalizarValor(valor: string | null) {
  if (!valor) {
    return VALOR_NAO_MEMBRO_PADRAO;
  }

  const numero = Number(valor.replace(",", "."));

  if (!Number.isFinite(numero) || numero <= 0) {
    return VALOR_NAO_MEMBRO_PADRAO;
  }

  return numero;
}

function CampoTexto({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  type = "text",
  maxLength,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (valor: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
  maxLength?: number;
}) {
  return (
    <label className="block">
      <span className="text-xs font-black uppercase tracking-wide text-gray-700">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </span>

      <input
        type={type}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-950 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
      />
    </label>
  );
}

function CheckoutCamisasConteudo() {
  const searchParams = useSearchParams();

  const produto = searchParams.get("produto") || "camisa-publico-oficial";
  const titulo =
    searchParams.get("titulo") || "Camisa Oficial do Público City Quest";
  const valorNaoMembro = normalizarValor(searchParams.get("valor"));

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");
  const [tamanho, setTamanho] = useState("M");
  const [quantidade, setQuantidade] = useState(1);
  const [membroClube, setMembroClube] = useState(false);

  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState("");
  const [numero, setNumero] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("SE");
  const [complemento, setComplemento] = useState("");

  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const valorUnitario = membroClube ? VALOR_MEMBRO : valorNaoMembro;
  const valorTotal = useMemo(() => {
    return valorUnitario * quantidade;
  }, [quantidade, valorUnitario]);

  async function finalizarCompra(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setCarregando(true);
      setErro(null);

      const resposta = await fetch("/api/checkout/camisas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tipo: "camisa-city-quest-prevenda",
          categoria: "camisa",
          produto,
          titulo,
          preVenda: true,
          prazoEnvioDias: PRAZO_ENVIO_DIAS,
          quantidade,
          tamanho,
          membroClube,
          valorUnitario,
          valorTotal,
          cliente: {
            nome,
            email,
            telefone,
            cpf,
          },
          entrega: {
            tipo: "envio",
            prazoDias: PRAZO_ENVIO_DIAS,
            cep,
            endereco,
            numero,
            bairro,
            cidade,
            uf,
            complemento,
          },
          metadata: {
            origem: "checkout-camisas",
            projeto: "City Quest",
            produto,
            titulo,
            categoria: "camisa",
            tipo: "camisa-city-quest-prevenda",
            pre_venda: true,
            prazo_envio_dias: PRAZO_ENVIO_DIAS,
            tamanho,
            quantidade,
            membro_clube: membroClube,
            valor_unitario: valorUnitario,
            valor_total: valorTotal,
          },
        }),
      });

      const dados = await resposta.json().catch(() => null);

      if (!resposta.ok) {
        throw new Error(
          dados?.erro ||
            dados?.message ||
            "Não foi possível iniciar o pagamento da camisa.",
        );
      }

      const linkPagamento =
        dados?.init_point ||
        dados?.sandbox_init_point ||
        dados?.url ||
        dados?.checkout_url;

      if (!linkPagamento) {
        throw new Error("O link de pagamento não foi retornado.");
      }

      window.location.href = linkPagamento;
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Erro inesperado ao finalizar a compra.",
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-gray-950 px-4 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/city-quest#camisas"
            className="inline-flex rounded-full bg-white/10 px-5 py-3 text-xs font-black uppercase tracking-wide text-white ring-1 ring-white/15 transition hover:bg-white/20"
          >
            Voltar para City Quest
          </Link>

          <span className="rounded-full bg-yellow-400 px-5 py-3 text-xs font-black uppercase tracking-wide text-gray-950 shadow-lg">
            Pré-venda oficial
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <section className="rounded-[2rem] bg-white p-5 text-gray-950 shadow-2xl md:p-8">
            <p className="inline-flex rounded-full bg-purple-700 px-5 py-2 text-xs font-black uppercase tracking-wide text-white">
              Camisa City Quest
            </p>

            <h1 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
              {titulo}
            </h1>

            <p className="mt-4 text-sm font-bold leading-relaxed text-gray-700 md:text-base">
              Esta camisa está em pré-venda. Após a confirmação do pagamento, o
              prazo estimado para envio é de até {PRAZO_ENVIO_DIAS} dias.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-blue-50 p-5 text-center ring-1 ring-blue-100">
                <p className="text-xs font-black uppercase tracking-wide text-blue-700">
                  Valor membro
                </p>
                <p className="mt-2 text-4xl font-black text-gray-950">
                  {formatarMoeda(VALOR_MEMBRO)}
                </p>
              </div>

              <div className="rounded-3xl bg-yellow-50 p-5 text-center ring-1 ring-yellow-200">
                <p className="text-xs font-black uppercase tracking-wide text-yellow-700">
                  Valor não membro
                </p>
                <p className="mt-2 text-4xl font-black text-gray-950">
                  {formatarMoeda(valorNaoMembro)}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-3xl bg-gray-950 p-5 text-white">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-yellow-300">
                Informações da pré-venda
              </p>

              <ul className="mt-4 space-y-3 text-sm font-bold leading-relaxed text-white/85">
                <li>• Produto oficial Hot Dogueres City Quest.</li>
                <li>• Valor especial para membros do Clube Hot Dogueres.</li>
                <li>• Prazo estimado de envio: até {PRAZO_ENVIO_DIAS} dias.</li>
                <li>• A produção pode ocorrer por lote para evitar estoque parado.</li>
                <li>• Confira o tamanho antes de finalizar a compra.</li>
              </ul>
            </div>
          </section>

          <section className="rounded-[2rem] bg-white p-5 text-gray-950 shadow-2xl md:p-8">
            <h2 className="text-2xl font-black leading-tight md:text-3xl">
              Finalizar pré-venda
            </h2>

            <p className="mt-2 text-sm font-bold leading-relaxed text-gray-600">
              Preencha os dados para gerar o pagamento da camisa.
            </p>

            <form onSubmit={finalizarCompra} className="mt-6 space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <CampoTexto
                  label="Nome completo"
                  name="nome"
                  value={nome}
                  onChange={setNome}
                  placeholder="Seu nome"
                  required
                />

                <CampoTexto
                  label="E-mail"
                  name="email"
                  value={email}
                  onChange={setEmail}
                  placeholder="seuemail@email.com"
                  type="email"
                  required
                />

                <CampoTexto
                  label="Telefone / WhatsApp"
                  name="telefone"
                  value={telefone}
                  onChange={setTelefone}
                  placeholder="(79) 99999-9999"
                  required
                />

                <CampoTexto
                  label="CPF"
                  name="cpf"
                  value={cpf}
                  onChange={setCpf}
                  placeholder="000.000.000-00"
                  required
                  maxLength={14}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <label className="block">
                  <span className="text-xs font-black uppercase tracking-wide text-gray-700">
                    Tamanho <span className="text-red-600">*</span>
                  </span>

                  <select
                    value={tamanho}
                    onChange={(event) => setTamanho(event.target.value)}
                    required
                    className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-950 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                  >
                    {TAMANHOS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-black uppercase tracking-wide text-gray-700">
                    Quantidade <span className="text-red-600">*</span>
                  </span>

                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={quantidade}
                    onChange={(event) =>
                      setQuantidade(
                        Math.max(1, Number(event.target.value) || 1),
                      )
                    }
                    required
                    className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-950 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                  />
                </label>

                <label className="flex items-center gap-3 rounded-2xl bg-blue-50 p-4 ring-1 ring-blue-100">
                  <input
                    type="checkbox"
                    checked={membroClube}
                    onChange={(event) => setMembroClube(event.target.checked)}
                    className="h-5 w-5 accent-blue-700"
                  />

                  <span className="text-sm font-black text-blue-900">
                    Sou membro do Clube Hot Dogueres
                  </span>
                </label>
              </div>

              <div className="rounded-3xl bg-gray-50 p-5 ring-1 ring-gray-200">
                <p className="text-xs font-black uppercase tracking-wide text-gray-700">
                  Endereço para envio
                </p>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <CampoTexto
                    label="CEP"
                    name="cep"
                    value={cep}
                    onChange={setCep}
                    placeholder="49000-000"
                    required
                  />

                  <CampoTexto
                    label="Cidade"
                    name="cidade"
                    value={cidade}
                    onChange={setCidade}
                    placeholder="Aracaju"
                    required
                  />

                  <CampoTexto
                    label="Endereço"
                    name="endereco"
                    value={endereco}
                    onChange={setEndereco}
                    placeholder="Rua, avenida, travessa..."
                    required
                  />

                  <CampoTexto
                    label="Número"
                    name="numero"
                    value={numero}
                    onChange={setNumero}
                    placeholder="123"
                    required
                  />

                  <CampoTexto
                    label="Bairro"
                    name="bairro"
                    value={bairro}
                    onChange={setBairro}
                    placeholder="Bairro"
                    required
                  />

                  <CampoTexto
                    label="UF"
                    name="uf"
                    value={uf}
                    onChange={(valor) => setUf(valor.toUpperCase())}
                    placeholder="SE"
                    required
                    maxLength={2}
                  />

                  <div className="md:col-span-2">
                    <CampoTexto
                      label="Complemento"
                      name="complemento"
                      value={complemento}
                      onChange={setComplemento}
                      placeholder="Apartamento, bloco, ponto de referência..."
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-gray-950 p-5 text-white">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-black uppercase tracking-wide text-yellow-300">
                      Total da pré-venda
                    </p>

                    <p className="mt-1 text-sm font-bold text-white/70">
                      {quantidade} unidade(s) • tamanho {tamanho} •{" "}
                      {membroClube ? "valor de membro" : "valor não membro"}
                    </p>
                  </div>

                  <p className="text-4xl font-black text-yellow-300">
                    {formatarMoeda(valorTotal)}
                  </p>
                </div>
              </div>

              {erro && (
                <div className="rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-700 ring-1 ring-red-200">
                  {erro}
                </div>
              )}

              <button
                type="submit"
                disabled={carregando}
                className="flex w-full justify-center rounded-full bg-purple-700 px-6 py-4 text-sm font-black uppercase tracking-wide text-white shadow-xl transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                {carregando ? "Gerando pagamento..." : "Finalizar pagamento"}
              </button>

              <p className="text-center text-xs font-bold leading-relaxed text-gray-500">
                Ao continuar, você será direcionado para o pagamento seguro.
              </p>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutCamisasPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-blue-950 px-4 text-white">
          <div className="rounded-3xl bg-white/10 p-6 text-center shadow-2xl ring-1 ring-white/15">
            <p className="text-sm font-black uppercase tracking-wide">
              Carregando checkout da camisa...
            </p>
          </div>
        </main>
      }
    >
      <CheckoutCamisasConteudo />
    </Suspense>
  );
}
