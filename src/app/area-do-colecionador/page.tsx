"use client";

import Image from "next/image";
import Link from "next/link";
import type { FormEvent, ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import SetasNavegacao from "@/components/SetasNavegacao";

const ANO_COLECAO = 2028;

type IngressoColecao = {
  id: string;
  titulo: string;
  descricao: string;
  imagem: string;
  tag: string;
  especial?: boolean;
};

type IngressoNaPasta = IngressoColecao & {
  quantidade: number;
  status?: string;
  nomeEternizado?: string;
};

type ApiIngresso = {
  id?: string | number;
  ingresso_id?: string | null;
  titulo?: string | null;
  descricao?: string | null;
  imagem?: string | null;
  tag?: string | null;
  especial?: boolean | null;
  quantidade?: number | null;
  status?: string | null;
  nome_eternizado?: string | null;
};

type ApiColecionadorResponse = {
  pasta?: {
    id: string;
    cpf: string;
    nome?: string | null;
    email?: string | null;
    telefone?: string | null;
  } | null;
  ingressos?: ApiIngresso[];
  error?: string;
  detalhe?: string;
};

const ingressosColecao: IngressoColecao[] = [
  {
    id: "ingresso-01",
    titulo: `Ingresso 01 — Mestre Dogueiro`,
    descricao:
      "Na pracinha do vilarejo, o Mestre Dogueiro prepara seus hot dogs como aprendeu com a mãe. Depois que ela se foi, ele assumiu o lugar dela e manteve viva essa tradição.",
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-01-${ANO_COLECAO}.png`,
    tag: `Coleção ${ANO_COLECAO}`,
  },
  {
    id: "ingresso-02",
    titulo: `Ingresso 02 — As roupas do pai`,
    descricao:
      "Quando era pequeno, ele ouvia as aventuras contadas pelo pai. Agora, chegou a hora de vestir essas lembranças e começar a escrever a própria história.",
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-02-${ANO_COLECAO}.png`,
    tag: `Coleção ${ANO_COLECAO}`,
  },
  {
    id: "ingresso-03",
    titulo: `Ingresso 03 — O Criador`,
    descricao:
      "Depois de perder a esposa e o filho, o cientista passou a viver isolado em uma ilha distante. Ali, dedica seus dias à criação de novas tecnologias.",
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-03-${ANO_COLECAO}.png`,
    tag: `Coleção ${ANO_COLECAO}`,
  },
  {
    id: "ingresso-04",
    titulo: `Ingresso 04 — Grande Robô`,
    descricao:
      "O segundo robô criado pelo cientista é conhecido como Final Boss. Sua aparência e seu jeito assustador fazem qualquer um pensar duas vezes antes de se aproximar.",
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-04-${ANO_COLECAO}.png`,
    tag: `Coleção ${ANO_COLECAO}`,
  },
  {
    id: "ingresso-05",
    titulo: `Ingresso 05 — Eraldo`,
    descricao:
      "Eraldo foi o primeiro robô criado pelo cientista, pensado inicialmente como um presente para o filho. Com o tempo, tornou-se seu assistente — e é superinteligente.",
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-05-${ANO_COLECAO}.png`,
    tag: `Coleção ${ANO_COLECAO}`,
  },
  {
    id: "ingresso-06",
    titulo: `Ingresso 06 — Os condimentos especiais`,
    descricao:
      "Aqui estão os condimentos especiais. Cada um guarda um sabor único — e talvez um segredo…",
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-06-${ANO_COLECAO}.png`,
    tag: `Coleção ${ANO_COLECAO}`,
  },
  {
    id: "ingresso-eternizados",
    titulo: `Eternizados ${ANO_COLECAO}`,
    descricao:
      "O primeiro encontro do protagonista com o Grande Robô, conhecido como Final Boss. A aparência assustadora do robô anuncia um desafio que ninguém vai esquecer.",
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-eternizados-${ANO_COLECAO}.png`,
    tag: `Ingresso oficial ${ANO_COLECAO}`,
    especial: true,
  },
];

const ingressoDestaque =
  ingressosColecao.find((ingresso) => ingresso.especial) ||
  ingressosColecao[0];

function limparNumero(valor: string) {
  return valor.replace(/\D/g, "");
}

function formatarCpf(valor: string) {
  const numeros = limparNumero(valor).slice(0, 11);

  if (numeros.length <= 3) return numeros;
  if (numeros.length <= 6) {
    return `${numeros.slice(0, 3)}.${numeros.slice(3)}`;
  }
  if (numeros.length <= 9) {
    return `${numeros.slice(0, 3)}.${numeros.slice(3, 6)}.${numeros.slice(6)}`;
  }

  return `${numeros.slice(0, 3)}.${numeros.slice(3, 6)}.${numeros.slice(
    6,
    9,
  )}-${numeros.slice(9)}`;
}

function formatarTelefone(valor: string) {
  const numeros = limparNumero(valor).slice(0, 11);

  if (numeros.length <= 2) return numeros;
  if (numeros.length <= 6) {
    return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  }
  if (numeros.length <= 10) {
    return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`;
  }

  return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
}

function formatarCpfExibicao(cpf: string) {
  const numeros = limparNumero(cpf).slice(0, 11);

  if (numeros.length !== 11) return numeros;
  return `***.${numeros.slice(3, 6)}.${numeros.slice(6, 9)}-**`;
}

function formatarTelefoneExibicao(telefone: string) {
  const numeros = limparNumero(telefone);

  if (numeros.length < 10) return "telefone cadastrado";
  return `(${numeros.slice(0, 2)}) *****-${numeros.slice(-4)}`;
}

function normalizarIngresso(apiIngresso: ApiIngresso): IngressoNaPasta {
  const ingressoId =
    apiIngresso.ingresso_id || String(apiIngresso.id || "ingresso");

  const ingressoBase = ingressosColecao.find(
    (ingresso) => ingresso.id === ingressoId,
  );

  return {
    id: ingressoId,
    titulo: apiIngresso.titulo || ingressoBase?.titulo || "Ingresso",
    descricao:
      apiIngresso.descricao ||
      ingressoBase?.descricao ||
      "Ingresso da coleção especial.",
    imagem:
      apiIngresso.imagem ||
      ingressoBase?.imagem ||
      `/ingressos/${ANO_COLECAO}/ingresso-01-${ANO_COLECAO}.png`,
    tag: apiIngresso.tag || ingressoBase?.tag || `Coleção ${ANO_COLECAO}`,
    especial: Boolean(apiIngresso.especial || ingressoBase?.especial),
    quantidade: Number(apiIngresso.quantidade || 1),
    status: apiIngresso.status || "aprovado",
    nomeEternizado: apiIngresso.nome_eternizado || "",
  };
}

function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-7xl px-4 ${className}`}
    >
      {children}
    </section>
  );
}

function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[2.5rem] bg-white shadow-xl ring-1 ring-red-100 ${className}`}
    >
      {children}
    </div>
  );
}

function Tag({
  children,
  variant = "red",
}: {
  children: ReactNode;
  variant?: "red" | "yellow";
}) {
  const base =
    "inline-flex rounded-full px-5 py-2 text-xs font-black uppercase tracking-wide";
  const styles = {
    red: "bg-red-600 text-white",
    yellow: "bg-yellow-400 text-gray-950",
  };

  return <p className={`${base} ${styles[variant]}`}>{children}</p>;
}

function Button({
  children,
  variant = "primary",
  href,
  onClick,
  disabled = false,
  className = "",
  type = "button",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark" | "yellow";
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit";
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-7 py-4 text-sm font-black uppercase tracking-wide transition shadow-lg disabled:cursor-not-allowed";

  const styles = {
    primary: "bg-red-600 text-white hover:bg-red-700",
    secondary:
      "border border-red-200 bg-white text-red-600 shadow-sm hover:bg-red-50",
    dark: "bg-gray-950 text-white hover:bg-gray-800",
    yellow: "bg-yellow-500 text-gray-950 hover:bg-yellow-600",
  };

  const classes = `${base} ${styles[variant]} ${disabled ? "opacity-60" : ""} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
}

function StatBox({
  value,
  label,
  color,
}: {
  value: ReactNode;
  label: string;
  color: "red" | "yellow" | "green";
}) {
  const bg = {
    red: "bg-red-50",
    yellow: "bg-yellow-50",
    green: "bg-green-50",
  };

  const text = {
    red: "text-red-600",
    yellow: "text-yellow-700",
    green: "text-green-700",
  };

  return (
    <div className={`rounded-3xl ${bg[color]} p-5 text-center`}>
      <p className={`text-3xl font-black ${text[color]}`}>{value}</p>
      <p className="mt-1 text-sm font-bold text-gray-600">{label}</p>
    </div>
  );
}

function FeatureCard({
  emoji,
  title,
  description,
  ringColor,
}: {
  emoji: string;
  title: string;
  description: string;
  ringColor: string;
}) {
  return (
    <div
      className={`rounded-[2rem] bg-white p-6 shadow-xl ring-1 ${ringColor}`}
    >
      <p className="text-4xl">{emoji}</p>
      <h3 className="mt-4 text-xl font-black">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        {description}
      </p>
    </div>
  );
}

function IngressoCard({
  ingresso,
  onAmpliar,
}: {
  ingresso: IngressoColecao;
  onAmpliar: (ingresso: IngressoColecao) => void;
}) {
  return (
    <article
      className={`group overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 transition hover:-translate-y-2 hover:shadow-2xl ${
        ingresso.especial
          ? "ring-yellow-300"
          : "ring-red-100 hover:ring-red-300"
      }`}
    >
      <button
        type="button"
        onClick={() => onAmpliar(ingresso)}
        className="relative h-[520px] w-full bg-[#fff7e8]"
        aria-label={`Ampliar ${ingresso.titulo}`}
      >
        <Image
          src={ingresso.imagem}
          alt={ingresso.titulo}
          fill
          sizes="(max-width: 768px) 100vw, 420px"
          className="object-contain p-2 transition duration-500 group-hover:scale-105"
          loading="lazy"
          unoptimized
        />
        <span className="absolute bottom-4 right-4 rounded-full bg-gray-950 px-5 py-3 text-xs font-black uppercase tracking-wide text-white shadow-lg">
          Ver maior
        </span>
      </button>

      <div className="p-5">
        <Tag variant={ingresso.especial ? "yellow" : "red"}>
          {ingresso.tag}
        </Tag>
        <h3 className="mt-3 text-2xl font-black">{ingresso.titulo}</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          {ingresso.descricao}
        </p>
      </div>
    </article>
  );
}

function ModalIngresso({
  ingresso,
  onClose,
}: {
  ingresso: IngressoColecao;
  onClose: () => void;
}) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm print:hidden"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Ingresso ampliado: ${ingresso.titulo}`}
    >
      <div
        className="relative max-h-[95vh] w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-gray-100 p-5">
          <div>
            <Tag variant={ingresso.especial ? "yellow" : "red"}>
              {ingresso.tag}
            </Tag>
            <h2 className="mt-1 text-2xl font-black md:text-4xl">
              {ingresso.titulo}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-600 text-2xl font-black text-white transition hover:bg-red-700"
            aria-label="Fechar ingresso ampliado"
          >
            ×
          </button>
        </div>

        <div className="relative h-[78vh] bg-[#fff7e8]">
          <Image
            src={ingresso.imagem}
            alt={ingresso.titulo}
            fill
            sizes="100vw"
            className="object-contain p-3"
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}

export default function AreaDoColecionadorPage() {
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpfAcessado, setCpfAcessado] = useState("");
  const [telefoneAcessado, setTelefoneAcessado] = useState("");
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [salvandoNome, setSalvandoNome] = useState(false);
  const [colecaoCpf, setColecaoCpf] = useState<IngressoNaPasta[]>([]);
  const [ingressoAmpliado, setIngressoAmpliado] =
    useState<IngressoColecao | null>(null);
  const [nomeEternizado, setNomeEternizado] = useState("");

  const totalIngressosNaPasta = useMemo(
    () =>
      colecaoCpf.reduce(
        (total, ingresso) => total + ingresso.quantidade,
        0,
      ),
    [colecaoCpf],
  );

  const possuiEternizado = useMemo(
    () => colecaoCpf.some((ingresso) => ingresso.especial),
    [colecaoCpf],
  );

  const totalComuns = useMemo(
    () =>
      colecaoCpf
        .filter((ingresso) => !ingresso.especial)
        .reduce((total, ingresso) => total + ingresso.quantidade, 0),
    [colecaoCpf],
  );

  async function acessarPasta(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");
    setMensagem("");

    const cpfLimpo = limparNumero(cpf);
    const telefoneLimpo = limparNumero(telefone);

    if (cpfLimpo.length !== 11) {
      setErro("Informe um CPF válido para acessar sua pasta.");
      return;
    }

    if (telefoneLimpo.length !== 10 && telefoneLimpo.length !== 11) {
      setErro("Informe o telefone usado na compra, com DDD.");
      return;
    }

    setCarregando(true);

    try {
      const parametros = new URLSearchParams({
        cpf: cpfLimpo,
        telefone: telefoneLimpo,
      });

      const resposta = await fetch(
        `/api/colecionador?${parametros.toString()}`,
        {
          method: "GET",
          cache: "no-store",
        },
      );

      const dados = (await resposta.json()) as ApiColecionadorResponse;

      if (!resposta.ok) {
        setErro(
          dados.error ||
            "Não foi possível confirmar os dados. Confira o CPF e o telefone.",
        );
        return;
      }

      const ingressos = (dados.ingressos || []).map(normalizarIngresso);

      setCpfAcessado(cpfLimpo);
      setTelefoneAcessado(telefoneLimpo);
      setColecaoCpf(ingressos);

      const ingressoEternizado = ingressos.find(
        (ingresso) => ingresso.especial,
      );
      setNomeEternizado(ingressoEternizado?.nomeEternizado || "");

      if (ingressos.length === 0 && !dados.pasta?.id) {
        setMensagem(
          "Nenhuma pasta encontrada com esses dados. Após a aprovação da compra, seus ingressos aparecerão aqui.",
        );
      }
    } catch {
      setErro("Não foi possível acessar a pasta agora. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  }

  async function salvarNomeEternizado() {
    if (!cpfAcessado || !telefoneAcessado) return;

    setErro("");
    setMensagem("");
    setSalvandoNome(true);

    try {
      const resposta = await fetch("/api/colecionador", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cpf: cpfAcessado,
          telefone: telefoneAcessado,
          nomeEternizado: nomeEternizado.trim().slice(0, 60),
        }),
      });

      const dados = (await resposta.json()) as ApiColecionadorResponse;

      if (!resposta.ok) {
        setErro(dados.error || "Erro ao salvar nome eternizado.");
        return;
      }

      setColecaoCpf((colecaoAtual) =>
        colecaoAtual.map((ingresso) =>
          ingresso.especial
            ? {
                ...ingresso,
                nomeEternizado: nomeEternizado.trim().slice(0, 60),
              }
            : ingresso,
        ),
      );
      setMensagem("Nome eternizado salvo com sucesso.");
    } catch {
      setErro("Não foi possível salvar o nome agora. Tente novamente.");
    } finally {
      setSalvandoNome(false);
    }
  }

  function limparPasta() {
    setCpfAcessado("");
    setTelefoneAcessado("");
    setColecaoCpf([]);
    setNomeEternizado("");
    setErro("");
    setMensagem("");
  }

  function imprimirColecao() {
    window.print();
  }

  if (!ingressoDestaque) return null;

  return (
    <>
      <SetasNavegacao
        anterior="/clube-de-membros"
        proxima="/loja-solidaria"
        labelAnterior="Voltar para Clube de Membros"
        labelProxima="Ir para Loja Solidária"
      />

      <main className="min-h-screen bg-[#fff7e8] text-gray-950">
        <section className="relative overflow-hidden px-4 py-10 md:py-14 print:hidden">
          <div className="absolute left-[-180px] top-[-180px] h-[360px] w-[360px] rounded-full bg-red-200/50 blur-3xl" />
          <div className="absolute bottom-[-200px] right-[-150px] h-[420px] w-[420px] rounded-full bg-yellow-200/70 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <Card className="p-6 md:p-10">
              <Tag>Área do Colecionador</Tag>

              <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
                Seus ingressos.
                <br />
                Sua pasta.
                <br />
                Sua história.
              </h1>

              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-700">
                Acesse sua coleção com o CPF e o telefone usados na compra,
                visualize seus ingressos, personalize o Eternizados e imprima
                sua lembrança da Hot Dogueres Solidária.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <StatBox value="CPF + telefone" label="Acesso à pasta" color="red" />
                <StatBox value={ANO_COLECAO} label="Coleção oficial" color="yellow" />
                <StatBox value="Print" label="Imprimir coleção" color="green" />
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#minha-pasta">Acessar minha pasta</Button>
                <Button href="#colecao" variant="secondary">
                  Ver coleção {ANO_COLECAO}
                </Button>
              </div>
            </Card>

            <Card className="bg-gray-950 p-5 text-white">
              <div className="rounded-[2rem] bg-white p-4">
                <button
                  type="button"
                  onClick={() => setIngressoAmpliado(ingressoDestaque)}
                  className="relative block h-[520px] w-full overflow-hidden rounded-[1.5rem] bg-[#fff7e8] transition hover:scale-[1.02]"
                  aria-label={`Ampliar ${ingressoDestaque.titulo}`}
                >
                  <Image
                    src={ingressoDestaque.imagem}
                    alt={ingressoDestaque.titulo}
                    fill
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-contain p-2"
                    priority
                    unoptimized
                  />
                </button>
              </div>

              <div className="mt-5 rounded-[2rem] bg-white p-5 text-center">
                <p className="text-xs font-black uppercase tracking-wide text-red-700">
                  Ingresso especial
                </p>
                <h2 className="mt-2 text-3xl font-black text-gray-950">
                  Eternizados {ANO_COLECAO}
                </h2>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-gray-950">
                  A peça especial da coleção, com possibilidade de salvar um
                  nome personalizado na pasta do colecionador.
                </p>
              </div>
            </Card>
          </div>
        </section>

        <Section id="minha-pasta" className="scroll-mt-28 pb-10">
          <Card className="p-6 md:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <Tag variant="yellow">Pasta do colecionador</Tag>

                <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
                  Acesse seus colecionáveis
                </h2>

                <p className="mt-4 text-lg leading-relaxed text-gray-700">
                  Informe o CPF e o telefone cadastrados na compra para abrir
                  sua pasta. Os ingressos aprovados serão exibidos aqui.
                </p>

                <form onSubmit={acessarPasta} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="cpf"
                      className="text-sm font-black uppercase tracking-wide text-gray-600"
                    >
                      CPF do comprador
                    </label>
                    <input
                      id="cpf"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      value={cpf}
                      onChange={(event) =>
                        setCpf(formatarCpf(event.target.value))
                      }
                      placeholder="000.000.000-00"
                      required
                      className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none transition focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="telefone"
                      className="text-sm font-black uppercase tracking-wide text-gray-600"
                    >
                      Telefone usado na compra
                    </label>
                    <input
                      id="telefone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={telefone}
                      onChange={(event) =>
                        setTelefone(formatarTelefone(event.target.value))
                      }
                      placeholder="(00) 00000-0000"
                      required
                      className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-4 text-gray-900 outline-none transition focus:border-red-500"
                    />
                  </div>

                  {erro && (
                    <div className="rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-600">
                      {erro}
                    </div>
                  )}

                  {mensagem && (
                    <div className="rounded-2xl bg-green-50 p-4 text-sm font-bold text-green-700">
                      {mensagem}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={carregando}
                    className="w-full rounded-full bg-red-600 px-6 py-4 text-sm font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                  >
                    {carregando ? "Validando dados..." : "Abrir minha pasta"}
                  </button>
                </form>

                <p className="mt-4 text-sm leading-relaxed text-gray-500">
                  O acesso deve ser confirmado com os dois dados cadastrados na
                  compra. Os ingressos aparecem após a aprovação do pagamento.
                </p>
              </div>

              <div className="rounded-[2rem] bg-gray-50 p-5">
                {cpfAcessado ? (
                  <>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-sm font-bold text-gray-600">
                        <p>
                          CPF:{" "}
                          <span className="text-gray-950">
                            {formatarCpfExibicao(cpfAcessado)}
                          </span>
                        </p>
                        <p className="mt-1">
                          Telefone:{" "}
                          <span className="text-gray-950">
                            {formatarTelefoneExibicao(telefoneAcessado)}
                          </span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={limparPasta}
                        className="text-sm font-black text-red-600 hover:underline"
                      >
                        Fechar pasta
                      </button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-3xl bg-white p-5 text-center shadow-sm">
                        <p className="text-3xl font-black text-red-600">
                          {totalIngressosNaPasta}
                        </p>
                        <p className="mt-1 text-xs font-black uppercase text-gray-500">
                          ingressos
                        </p>
                      </div>

                      <div className="rounded-3xl bg-white p-5 text-center shadow-sm">
                        <p className="text-3xl font-black text-gray-950">
                          {totalComuns}
                        </p>
                        <p className="mt-1 text-xs font-black uppercase text-gray-500">
                          comuns
                        </p>
                      </div>

                      <div className="rounded-3xl bg-white p-5 text-center shadow-sm">
                        <p className="text-3xl font-black text-yellow-700">
                          {possuiEternizado ? "Sim" : "Não"}
                        </p>
                        <p className="mt-1 text-xs font-black uppercase text-gray-500">
                          eternizado
                        </p>
                      </div>
                    </div>

                    {colecaoCpf.length === 0 ? (
                      <div className="mt-6 rounded-3xl bg-white p-6 text-center shadow-sm">
                        <p className="text-xl font-black text-gray-950">
                          Nenhum ingresso encontrado.
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-gray-600">
                          Quando a compra vinculada a esses dados for aprovada,
                          os ingressos aparecerão aqui.
                        </p>
                        <Link
                          href="/#ingressos"
                          className="mt-5 inline-flex rounded-full bg-red-600 px-6 py-3 text-sm font-black uppercase tracking-wide text-white transition hover:bg-red-700"
                        >
                          Comprar ingressos
                        </Link>
                      </div>
                    ) : (
                      <>
                        {possuiEternizado && (
                          <div className="mt-6 rounded-3xl bg-yellow-50 p-5 ring-1 ring-yellow-200">
                            <p className="text-sm font-black uppercase tracking-wide text-yellow-800">
                              Nome no ingresso Eternizados
                            </p>
                            <h3 className="mt-2 text-2xl font-black text-gray-950">
                              Personalize sua lembrança
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-gray-700">
                              Digite o nome que deseja salvar na sua pasta para
                              acompanhar o ingresso Eternizados.
                            </p>

                            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
                              <input
                                id="nome-eternizado"
                                type="text"
                                value={nomeEternizado}
                                maxLength={60}
                                onChange={(event) =>
                                  setNomeEternizado(event.target.value)
                                }
                                placeholder="Nome para eternizar"
                                className="rounded-2xl border border-yellow-200 px-5 py-4 text-gray-900 outline-none focus:border-yellow-500"
                              />
                              <Button
                                variant="yellow"
                                onClick={salvarNomeEternizado}
                                disabled={
                                  salvandoNome ||
                                  nomeEternizado.trim().length === 0
                                }
                              >
                                {salvandoNome ? "Salvando..." : "Salvar nome"}
                              </Button>
                            </div>

                            <p className="mt-2 text-right text-xs text-gray-500">
                              {nomeEternizado.trim().length}/60 caracteres
                            </p>
                          </div>
                        )}

                        <div className="mt-6 grid gap-5 md:grid-cols-2">
                          {colecaoCpf.map((ingresso) => (
                            <article
                              key={ingresso.id}
                              className={`overflow-hidden rounded-[2rem] bg-white shadow-md ring-1 ${
                                ingresso.especial
                                  ? "ring-yellow-300"
                                  : "ring-red-100"
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setIngressoAmpliado(ingresso)
                                }
                                className="relative h-[420px] w-full bg-[#fff7e8]"
                                aria-label={`Ampliar ${ingresso.titulo}`}
                              >
                                <Image
                                  src={ingresso.imagem}
                                  alt={ingresso.titulo}
                                  fill
                                  sizes="(max-width: 768px) 100vw, 420px"
                                  className="object-contain p-2"
                                  unoptimized
                                />
                              </button>

                              <div className="p-5">
                                <Tag
                                  variant={
                                    ingresso.especial ? "yellow" : "red"
                                  }
                                >
                                  {ingresso.tag}
                                </Tag>
                                <h3 className="mt-3 text-2xl font-black text-gray-950">
                                  {ingresso.titulo}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                  {ingresso.descricao}
                                </p>

                                {ingresso.especial &&
                                  ingresso.nomeEternizado && (
                                    <p className="mt-3 rounded-2xl bg-yellow-50 p-3 text-sm font-black text-yellow-800">
                                      Nome eternizado:{" "}
                                      {ingresso.nomeEternizado}
                                    </p>
                                  )}

                                <div className="mt-4 flex items-center justify-between rounded-2xl bg-gray-50 p-4">
                                  <span className="text-sm font-bold text-gray-600">
                                    Quantidade
                                  </span>
                                  <strong className="text-xl text-gray-950">
                                    {ingresso.quantidade}
                                  </strong>
                                </div>
                              </div>
                            </article>
                          ))}
                        </div>

                        <Button
                          variant="dark"
                          onClick={imprimirColecao}
                          className="mt-6 w-full"
                        >
                          Imprimir minha coleção
                        </Button>
                      </>
                    )}
                  </>
                ) : (
                  <div className="flex min-h-[420px] items-center justify-center rounded-[2rem] bg-white p-8 text-center shadow-sm">
                    <div>
                      <p className="text-5xl">🎟️</p>
                      <h3 className="mt-4 text-2xl font-black text-gray-950">
                        Sua pasta aparecerá aqui
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-600">
                        Informe o CPF e o telefone usados na compra para
                        visualizar seus ingressos, personalizar o Eternizados e
                        imprimir a coleção.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </Section>

        <Section className="pb-10 print:hidden">
          <div className="grid gap-5 md:grid-cols-4">
            <FeatureCard
              emoji="🗂️"
              title="Pasta protegida"
              description="O acesso à pasta utiliza o CPF e o telefone cadastrados na compra."
              ringColor="ring-red-100"
            />
            <FeatureCard
              emoji="⭐"
              title="Nome Eternizado"
              description="Quem desbloquear o ingresso especial poderá salvar um nome na pasta."
              ringColor="ring-yellow-200"
            />
            <FeatureCard
              emoji="🖨️"
              title="Impressão"
              description="Imprima sua coleção ou escolha salvar a página em PDF pelo navegador."
              ringColor="ring-green-100"
            />
            <FeatureCard
              emoji="🏆"
              title="Ranking"
              description="A coleção poderá se conectar ao Ranking do Bem futuramente."
              ringColor="ring-blue-100"
            />
          </div>
        </Section>

        <Section id="colecao" className="scroll-mt-28 pb-12 print:hidden">
          <Card className="p-6 md:p-10">
            <div className="text-center">
              <Tag>Coleção Especial {ANO_COLECAO}</Tag>
              <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
                Os ingressos oficiais da campanha
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-700">
                Conheça os modelos da coleção e as histórias de cada ingresso.
                As narrativas aparecem abaixo das artes para preservar a
                leitura e o visual dos colecionáveis.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {ingressosColecao.map((ingresso) => (
                <IngressoCard
                  key={ingresso.id}
                  ingresso={ingresso}
                  onAmpliar={setIngressoAmpliado}
                />
              ))}
            </div>

            <div className="mt-12 rounded-[2rem] bg-[#fff7e8] p-7 text-center ring-1 ring-red-100 md:p-10">
              <h3 className="text-2xl font-black md:text-4xl">
                Quer saber como essa história termina?
              </h3>
              <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-gray-700 md:text-lg">
                Descubra nos livros do Ecossistema Hot Dogueres.
              </p>
              <Button href="/loja-solidaria" className="mt-6">
                Encontrar os livros
              </Button>
            </div>
          </Card>
        </Section>

        <Section id="ranking" className="pb-12 print:hidden">
          <Card className="bg-gray-950 p-6 text-white md:p-10">
            <div className="text-center">
              <Tag>Ranking dos colecionadores</Tag>
              <h2 className="mt-4 text-3xl font-black text-red-500 md:text-5xl">
                Top Colecionadores da Solidariedade
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-lg font-semibold leading-relaxed text-red-500">
                Em breve, os colecionadores poderão aparecer no ranking conforme
                suas compras aprovadas e participação nas campanhas.
              </p>
            </div>

            <div className="mt-8 rounded-3xl bg-yellow-50 p-6 text-center text-gray-950 ring-1 ring-yellow-200">
              <p className="text-xl font-black text-gray-950">
                Ranking em breve
              </p>
              <p className="mt-2 text-sm text-gray-800">
                As posições serão exibidas quando houver uma classificação
                oficial disponível.
              </p>
            </div>
          </Card>
        </Section>

        <Section className="pb-16 print:hidden">
          <Card className="p-8 text-center">
            <h2 className="text-3xl font-black md:text-5xl">
              Já faz parte da coleção?
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-700">
              Acesse sua pasta com CPF e telefone, confira seus ingressos,
              personalize seu Eternizados e guarde sua história.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="#minha-pasta">Abrir minha pasta</Button>
              <Button href="/loja-solidaria" variant="secondary">
                Encontrar os livros
              </Button>
            </div>
          </Card>
        </Section>

        <footer className="border-t border-red-100 bg-white px-4 py-8 print:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 text-center md:flex-row md:items-center md:justify-between md:text-left">
            <div>
              <p className="font-black text-gray-950">
                Hot Dogueres Solidária
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Transformando solidariedade em história.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 text-sm font-bold text-gray-600 md:justify-end">
              <Link href="/">Página inicial</Link>
              <Link href="/loja-solidaria">Loja Solidária</Link>
              <Link href="/ranking-do-bem">Ranking do Bem</Link>
            </div>
          </div>
        </footer>

        {ingressoAmpliado && (
          <ModalIngresso
            ingresso={ingressoAmpliado}
            onClose={() => setIngressoAmpliado(null)}
          />
        )}
      </main>
    </>
  );
}
