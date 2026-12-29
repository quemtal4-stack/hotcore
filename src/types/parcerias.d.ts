// Em: src/types/parcerias.d.ts

export type ModalidadeParceria = "cota_fixa" | "permuta_anual" | "permuta_grande_evento";

export type OpcaoPermuta =
  | "agua"
  | "alimentos"
  | "bebidas"
  | "estrutura"
  | "divulgacao"
  | "servicos"
  | "brindes"
  | "outra";

export type CotaParceria = {
  id: string;
  nome: string;
  modalidade: ModalidadeParceria;
  opcaoPermuta?: OpcaoPermuta;
  valorReferencia: number;
  valorEditavel: boolean;
  descricao: string;
  ativa: boolean;
};
