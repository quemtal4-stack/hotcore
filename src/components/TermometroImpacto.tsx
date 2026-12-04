"use client";

import { useMetaImpacto } from "@/hooks/useMetaImpacto";

function formatarNumero(valor: number) {
  const numeroSeguro = Number.isFinite(valor) ? valor : 0;

  return new Intl.NumberFormat("pt-BR").format(numeroSeguro);
}

function formatarPercentual(valor: number) {
  const numeroSeguro = Number.isFinite(valor) ? valor : 0;

  return `${numeroSeguro.toFixed(2).replace(".", ",")}%`;
}

function calcularPercentual(valorAtual: number, meta: number) {
  if (!Number.isFinite(valorAtual) || !Number.isFinite(meta) || meta <= 0) {
    return 0;
  }

  return Math.min((valorAtual / meta) * 100, 100);
}

function BarraProgresso({
  percentual,
  cor = "bg-red-600",
}: {
  percentual: number;
  cor?: string;
}) {
  const largura = Math.min(Math.max(percentual, 0), 100);

  return (
    <div className="h-5 w-full overflow-hidden rounded-full bg-zinc-200 md:h-6">
      <div
        className={`h-full rounded-full ${cor} transition-all duration-700`}
        style={{
          width: `${largura}%`,
        }}
      />
    </div>
  );
}

function CardResumo({
  titulo,
  valor,
  sufixo = "",
}: {
  titulo: string;
  valor: number;
  sufixo?: string;
}) {
  return (
    <div className="rounded-2xl bg-zinc-50 p-4 shadow-sm">
      <p className="text-base font-bold text-zinc-600 md:text-lg">{titulo}</p>

      <p className="mt-1 text-2xl font-black text-zinc-950 md:text-3xl">
        {formatarNumero(valor)}
        {sufixo}
      </p>
    </div>
  );
}

export function TermometroImpacto() {
  const { data, loading, error } = useMetaImpacto();

  if (loading) {
    return (
      <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm md:p-8">
        <p className="text-lg font-bold text-zinc-600 md:text-xl">
          Carregando metas...
        </p>
      </section>
    );
  }

  if (error || !data) {
    return (
      <section className="rounded-3xl border border-red-200 bg-red-50 p-6 md:p-8">
        <p className="text-lg font-bold text-red-700 md:text-xl">
          Não foi possível carregar os termômetros agora.
        </p>
      </section>
    );
  }

  const metaIngressos = data.meta?.ingressos ?? 0;

  const ingressosVendidos = data.ingressos?.vendidos ?? 0;
  const ingressosComuns = data.ingressos?.comuns ?? 0;
  const ingressosFixos = data.ingressos?.fixos ?? 0;
  const ingressosEventos = data.ingressos?.eventos ?? 0;
  const ingressosEternizados = data.ingressos?.eternizados ?? 0;
  const ingressosArquivo =
    data.ingressos?.arquivo ?? data.ingressos?.arquivos ?? 0;

  const ingressosOutros = Math.max(
    ingressosComuns - ingressosFixos - ingressosEventos - ingressosArquivo,
    0,
  );

  const ingressosRestantes =
    data.ingressos?.restantes ?? Math.max(metaIngressos - ingressosVendidos, 0);

  const percentualIngressos =
    data.ingressos?.percentual ??
    calcularPercentual(ingressosVendidos, metaIngressos);

  const metaAlimentosKg = data.meta?.alimentos_kg ?? 0;
  const metaAlimentosToneladas =
    data.meta?.alimentos_toneladas ?? metaAlimentosKg / 1000;

  const alimentosKg = data.alimentos?.kg ?? 0;
  const alimentosRestantesKg =
    data.alimentos?.restantes_kg ?? Math.max(metaAlimentosKg - alimentosKg, 0);
  const percentualAlimentos =
    data.alimentos?.percentual ??
    calcularPercentual(alimentosKg, metaAlimentosKg);

  const alimentosPorIngressos = data.fontes?.ingressos_kg ?? 0;
  const alimentosPorKits = data.fontes?.kits_kg ?? 0;
  const alimentosPorMembros = data.fontes?.membros_kg ?? 0;
  const alimentosPorOutros = data.fontes?.outros_kg ?? 0;

  return (
    <section className="grid gap-6 md:grid-cols-2">
      <article className="rounded-3xl border border-red-100 bg-white p-6 shadow-lg md:p-8">
        <div className="mb-5">
          <p className="text-base font-black uppercase tracking-wide text-red-600 md:text-lg">
            Meta de ingressos
          </p>

          <h2 className="mt-2 text-3xl font-black leading-tight text-zinc-950 md:text-4xl">
            {formatarNumero(ingressosVendidos)} de{" "}
            {formatarNumero(metaIngressos)} ingressos
          </h2>

          <p className="mt-3 text-lg font-bold leading-relaxed text-zinc-700 md:text-xl">
            Faltam{" "}
            <span className="font-black text-red-600">
              {formatarNumero(ingressosRestantes)}
            </span>{" "}
            ingressos para batermos a meta.
          </p>
        </div>

        <BarraProgresso percentual={percentualIngressos} cor="bg-red-600" />

        <div className="mt-4 flex items-center justify-between gap-3 text-base font-black text-zinc-700 md:text-lg">
          <span className="rounded-full bg-red-50 px-4 py-2 text-red-600">
            {formatarPercentual(percentualIngressos)}
          </span>

          <span className="rounded-full bg-zinc-100 px-4 py-2 text-zinc-800">
            Meta: {formatarNumero(metaIngressos)}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <CardResumo titulo="Ingressos fixos" valor={ingressosFixos} />
          <CardResumo titulo="Ingressos eventos" valor={ingressosEventos} />
          <CardResumo titulo="Eternizados" valor={ingressosEternizados} />
          <CardResumo titulo="Ingresso Arquivo" valor={ingressosArquivo} />

          {ingressosOutros > 0 && (
            <CardResumo titulo="Outros ingressos" valor={ingressosOutros} />
          )}
        </div>

        <div className="mt-5 rounded-2xl bg-red-50 p-4">
          <p className="text-sm font-black uppercase tracking-wide text-red-600">
            Contagem incluída no termômetro
          </p>

          <p className="mt-2 text-sm font-bold leading-relaxed text-zinc-700 md:text-base">
            Entram aqui os ingressos fixos, ingressos de eventos, ingressos
            eternizados e Ingresso Arquivo aprovados no pagamento.
          </p>
        </div>
      </article>

      <article className="rounded-3xl border border-green-100 bg-white p-6 shadow-lg md:p-8">
        <div className="mb-5">
          <p className="text-base font-black uppercase tracking-wide text-green-700 md:text-lg">
            Meta de alimentos
          </p>

          <h2 className="mt-2 text-3xl font-black leading-tight text-zinc-950 md:text-4xl">
            {formatarNumero(alimentosKg)} kg de{" "}
            {formatarNumero(metaAlimentosKg)} kg
          </h2>

          <p className="mt-3 text-lg font-bold leading-relaxed text-zinc-700 md:text-xl">
            Meta total:{" "}
            <span className="font-black text-green-700">
              {formatarNumero(metaAlimentosToneladas)} toneladas
            </span>{" "}
            de alimentos não perecíveis.
          </p>
        </div>

        <BarraProgresso percentual={percentualAlimentos} cor="bg-green-600" />

        <div className="mt-4 flex items-center justify-between gap-3 text-base font-black text-zinc-700 md:text-lg">
          <span className="rounded-full bg-green-50 px-4 py-2 text-green-700">
            {formatarPercentual(percentualAlimentos)}
          </span>

          <span className="rounded-full bg-zinc-100 px-4 py-2 text-zinc-800">
            Faltam {formatarNumero(alimentosRestantesKg)} kg
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <CardResumo
            titulo="Por ingressos"
            valor={alimentosPorIngressos}
            sufixo=" kg"
          />

          <CardResumo titulo="Por kits" valor={alimentosPorKits} sufixo=" kg" />

          <CardResumo
            titulo="Por membros"
            valor={alimentosPorMembros}
            sufixo=" kg"
          />

          <CardResumo
            titulo="Outros"
            valor={alimentosPorOutros}
            sufixo=" kg"
          />
        </div>
      </article>
    </section>
  );
}
