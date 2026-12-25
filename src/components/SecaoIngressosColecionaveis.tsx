import { create } from "zustand";
import {
  KG_INGRESSO_COMUM,
  KG_INGRESSO_ESPECIAL,
  QUANTIDADE_INGRESSOS_COMUNS_PARA_ETERNIZADO,
  VALOR_INGRESSO_COMUM,
  VALOR_INGRESSO_ESPECIAL,
  ingressos,
} from "@/data/ingressos";

type IngressosState = {
  quantidades: Record<number, number>; // Armazena a quantidade por ID do ingresso
  incluirSextoIngresso: boolean;
};

type IngressosActions = {
  adicionar: (id: number) => void;
  remover: (id: number) => void;
  alternarSextoIngresso: () => void;
  irParaCadastro: () => void;
};

const initialState: IngressosState = {
  quantidades: {},
  incluirSextoIngresso: false,
};

export const useIngressosColecionaveisStore = create<
  IngressosState & IngressosActions
>((set, get) => ({
  ...initialState,

  adicionar: (id) => {
    const { quantidades } = get();
    const totalAtual = Object.values(quantidades).reduce(
      (acc: number, q: number) => acc + q,
      0,
    );
    if (totalAtual >= QUANTIDADE_INGRESSOS_COMUNS_PARA_ETERNIZADO) return;

    set((state) => ({
      quantidades: {
        ...state.quantidades,
        [id]: (state.quantidades[id] ?? 0) + 1,
      },
    }));
  },

  remover: (id) => {
    set((state) => {
      const novasQuantidades = { ...state.quantidades };
      const quantidadeAtual = novasQuantidades[id] ?? 0;

      if (quantidadeAtual <= 1) {
        delete novasQuantidades[id];
      } else {
        novasQuantidades[id] = quantidadeAtual - 1;
      }

      const totalAposRemover = Object.values(novasQuantidades).reduce(
        (acc: number, q: number) => acc + q,
        0,
      );
      const incluirSextoIngresso =
        state.incluirSextoIngresso &&
        totalAposRemover === QUANTIDADE_INGRESSOS_COMUNS_PARA_ETERNIZADO;

      return { quantidades: novasQuantidades, incluirSextoIngresso };
    });
  },

  alternarSextoIngresso: () => {
    const { quantidades } = get();
    const totalComuns = Object.values(quantidades).reduce(
      (acc: number, q: number) => acc + q,
      0,
    );
    if (totalComuns !== QUANTIDADE_INGRESSOS_COMUNS_PARA_ETERNIZADO) return;

    set((state) => ({ incluirSextoIngresso: !state.incluirSextoIngresso }));
  },

  irParaCadastro: () => {
    const { quantidades, incluirSextoIngresso } = get();
    const totalComuns = Object.values(quantidades).reduce(
      (acc: number, q: number) => acc + q,
      0,
    );
    if (totalComuns === 0) return;

    const subtotal = totalComuns * VALOR_INGRESSO_COMUM;
    const total = subtotal + (incluirSextoIngresso ? VALOR_INGRESSO_ESPECIAL : 0);
    const doacao = totalComuns * KG_INGRESSO_COMUM + (incluirSextoIngresso ? KG_INGRESSO_ESPECIAL : 0);

    const ingressosSelecionados = Object.entries(quantidades)
      .map(([id, quantidade]) => {
        const ingresso = ingressos.find((i) => i.id === Number(id));
        return { nome: ingresso?.nome || `Ingresso #${id}`, quantidade };
      })
      .map((i) => `${i.nome} (${i.quantidade}x)`)
      .join(", ");

    const params = new URLSearchParams({
      tipo: "ingresso-solidario-colecionavel",
      produto: "ingresso-solidario-colecionavel",
      titulo: "Ingresso Solidário Colecionável",
      ingressosSelecionados,
      sextoIngresso: incluirSextoIngresso ? "sim" : "nao",
      quantidadeTotal: String(totalComuns + (incluirSextoIngresso ? 1 : 0)),
      kgAlimentos: String(doacao),
      valor: String(total),
    });

    window.location.href = `/cadastro?${params.toString()}`;
  },
}));
