// Em: src/components/BlocoProjetoRevelaHome.tsx (Refatorado)

"use client";

import { useProjetoRevela } from "@/hooks/useProjetoRevela";
import { formatarMoeda } from "@/lib/formatters";
import { COTAS_PROJETO_REVELA, ITENS_IMPLANTACAO } from "@/data/projetoRevelaData";
import ButtonLink from "@/components/ButtonLink"; // Nosso componente!

const META_MENSAL_RECORRENTE_REAIS = 25000;

export default function BlocoProjetoRevelaHome() {
  const { totalArrecadado, metaProjetoRevela, atualizadoEm, carregando, erro } = useProjetoRevela();

  // A lógica de cálculo permanece, pois é específica da renderização
  const metaSegura = Math.max(metaProjetoRevela, 1);
  const porcentagem = Math.min((totalArrecadado / metaSegura) * 100, 100);
  const faltaParaMeta = Math.max(metaProjetoRevela - totalArrecadado, 0);
  const larguraBarra = porcentagem > 0 && porcentagem < 3 ? 3 : porcentagem;

 <div className="mt-5 grid gap-3 sm:grid-cols-2">
    <ButtonLink
      href="/projeto-revela"
      variant="solid"
      className="flex justify-center bg-purple-700 text-xs tracking-wide text-white transition hover:-translate-y-1 hover:bg-purple-800"
    >
      Conhecer o projeto
    </ButtonLink>

    <ButtonLink
      href="/projeto-revela#apoie"
      variant="solid"
      className="flex justify-center bg-yellow-400 text-xs tracking-wide text-gray-950 transition hover:-translate-y-1 hover:bg-yellow-500"
    >
      Apoiar agora
    </ButtonLink>
</div>}
