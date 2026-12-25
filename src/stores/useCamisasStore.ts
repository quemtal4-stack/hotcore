import { create } from "zustand";
import {
  TamanhoCamisa,
  CamisaEvento,
  INGRESSOS_SIMBOLICOS_POR_CAMISA,
  KG_ALIMENTOS_POR_CAMISA,
} from "@/data/camisas";

// Funções utilitárias que não dependem de React
function somenteNumeros(valor: string) {
  return valor.replace(/\D/g, "");
}

export type FormularioCamisa = {
  quantidade: number;
  tamanho: TamanhoCamisa;
  nomeCompleto: string;
  cpf: string;
  telefone: string;
};

type CamisasState = {
  formularios: Record<string, FormularioCamisa>;
  carregando: string | null;
};

type CamisasActions = {
  getFormulario: (camisaId: string) => FormularioCamisa;
  atualizarFormulario: (
    camisaId: string,
    dados: Partial<FormularioCamisa>,
  ) => void;
  comprarCamisa: (camisa: CamisaEvento, status: { compraLiberada: boolean }) => Promise<void>;
};

const initialState: CamisasState = {
  formularios: {},
  carregando: null,
};

export const useCamisasStore = create<CamisasState & CamisasActions>(
  (set, get) => ({
    ...initialState,

    getFormulario: (camisaId: string): FormularioCamisa => {
      return (
        get().formularios[camisaId] || {
          quantidade: 1,
          tamanho: "M",
          nomeCompleto: "",
          cpf: "",
          telefone: "",
        }
      );
    },

    atualizarFormulario: (camisaId, dados) => {
      set((state) => {
        const formularioAtual = state.getFormulario(camisaId);
        return {
          formularios: {
            ...state.formularios,
            [camisaId]: { ...formularioAtual, ...dados },
          },
        };
      });
    },

    comprarCamisa: async (camisa, status) => {
      const formulario = get().getFormulario(camisa.id);
      const cpfNumeros = somenteNumeros(formulario.cpf);
      const telefoneNumeros = somenteNumeros(formulario.telefone);

      if (!status.compraLiberada) {
        alert("A pré-venda não está disponível.");
        return;
      }
      if (!formulario.nomeCompleto.trim()) {
        alert("Informe o nome completo.");
        return;
      }
      if (cpfNumeros.length !== 11) {
        alert("Informe um CPF válido.");
        return;
      }
      if (telefoneNumeros.length < 10) {
        alert("Informe um telefone válido.");
        return;
      }

      try {
        set({ carregando: camisa.id });

        const resposta = await fetch("/api/checkout/camisas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: camisa.id,
            titulo: camisa.titulo,
            projeto: camisa.projeto,
            quantidade: formulario.quantidade,
            tamanho: formulario.tamanho,
            valorUnitario: camisa.valor,
            nomeComprador: formulario.nomeCompleto.trim(),
            cpfComprador: cpfNumeros,
            whatsappComprador: telefoneNumeros,
            modalidadeEntrega: "retirada_evento",
            tipoEntrega: "Retirada no local do evento",
            localRetirada: camisa.localRetirada,
            observacaoRetirada: camisa.observacaoRetirada,
            dataEvento: camisa.dataEvento,
            ingressosSimbolicos: formulario.quantidade * INGRESSOS_SIMBOLICOS_POR_CAMISA,
            kgAlimentos: formulario.quantidade * KG_ALIMENTOS_POR_CAMISA,
          }),
        });
        
        const dados = await resposta.json();
        
        const linkPagamento = dados.init_point || dados.initPoint || dados.url || dados.sandbox_init_point || "";

        if (linkPagamento) {
          window.location.href = linkPagamento;
        } else {
          alert(dados.error || "Não foi possível iniciar o pagamento.");
        }
      } catch (erro) {
        console.error("Erro ao comprar camisa:", erro);
        alert("Erro ao conectar com o pagamento. Tente novamente.");
      } finally {
        set({ carregando: null });
      }
    },
  }),
);
