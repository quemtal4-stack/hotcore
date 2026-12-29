// Em: src/components/PainelImpactoAcumulado.tsx

"use client";

import { useState, useEffect } from "react";
import { PainelCard } from "@/components/admin/PainelCard";
import { Heart, UtensilsCrossed, Dog, Package, Recycle, Trees, University, Book, PackageOpen, AlertCircle } from "lucide-react";

// --- Tipagem ---
// ERRO 7: A prop `valor` em PainelCard espera string ou number. Ajustamos o tipo aqui para refletir isso.
type Indicador = {
  titulo: string;
  valor: string | number;
  icone: string;
  tema?: "blue" | "green" | "emerald" | "yellow" | "gray" | "red";
};

type Acao = {
  titulo: string;
  status: string;
};

// --- Mapeamento de Ícones ---
// ERROS 8 e 9: O mapa agora armazena o *componente* do ícone, não o elemento JSX.
const icones: Record<string, React.ElementType> = {
  familias: Heart,
  cestas: UtensilsCrossed,
  animais: Dog,
  alimentos: Package,
  reciclagem: Recycle,
  arvores: Trees, // Nome corrigido de 'Tree' para 'Trees'
  instituicoes: University,
  livros: Book,
  brinquedos: PackageOpen, // Nome corrigido de 'BoxOpen' para 'PackageOpen'
};

export function PainelImpactoAcumulado() {
  // ERROS 1, 2, 4, 5: As declarações duplicadas foram removidas.
  const [indicadores, setIndicadores] = useState<Indicador[]>([]);
  const [acoes, setAcoes] = useState<Acao[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchData() {
      try {
        const response = await fetch("/api/metas/impacto");
        if (!isMounted) return;

        if (!response.ok) {
          throw new Error("Falha ao carregar os dados de impacto.");
        }
        const data = await response.json();

        if (data.ok && data.indicadores && data.acoes) {
          setIndicadores(data.indicadores);
          setAcoes(data.acoes);
        } else {
          throw new Error(data.error || "Formato de dados da API é inválido.");
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Ocorreu um erro desconhecido.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => { isMounted = false; };
  }, []);

  if (loading) {
    return (
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="animate-pulse rounded-3xl bg-white p-6 shadow-xl">
            <div className="mb-3 h-8 w-8 rounded-lg bg-gray-200"></div>
            <div className="mb-2 h-9 w-24 rounded-md bg-gray-300"></div>
            <div className="h-5 w-32 rounded-md bg-gray-200"></div>
          </div>
        ))}
      </section>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center gap-4 rounded-3xl bg-red-100 p-6 text-center shadow-xl">
        <AlertCircle className="h-8 w-8 text-red-700" />
        <p className="font-black text-red-800">Erro: {error}</p>
      </div>
    );
  }

  return (
    <>
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {indicadores.map((indicador, index) => {
          // ERROS 8 e 9: A seleção do ícone agora é segura e sempre retorna um componente válido.
          const Icone = icones[indicador.icone] || Heart; 
          // O tema 'red' é tratado para não quebrar a tipagem do PainelCard.
          const temaValido = indicador.tema === "red" ? "gray" : indicador.tema;
          const valorNumerico = typeof indicador.valor === "number"
            ? indicador.valor
            : Number(indicador.valor);

          return (
            <PainelCard
              key={`${indicador.titulo}-${index}`}
              titulo={indicador.titulo}
              valor={Number.isFinite(valorNumerico) ? valorNumerico : 0}
              icone={<Icone />} // Agora <Icone /> é uma renderização JSX válida.
              tema={temaValido || "gray"}
            />
          );
        })}
      </section>

      <section className="mt-8 rounded-3xl bg-white p-6 shadow-xl">
        <h2 className="text-2xl font-black text-gray-950">Ações solidárias</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {acoes.map((acao, index) => (
            <article
              key={`${acao.titulo}-${index}`}
              className="rounded-2xl border border-green-200 bg-green-50 p-5"
            >
              <h3 className="text-lg font-black text-green-900">{acao.titulo}</h3>
              <p className="mt-3 inline-block rounded-full bg-green-700 px-4 py-2 text-xs font-black text-white">
                {acao.status}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
