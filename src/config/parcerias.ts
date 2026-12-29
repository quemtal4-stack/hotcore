// Em: src/config/parcerias.ts

import type { CotaParceria, ModalidadeParceria, OpcaoPermuta } from "@/types/parcerias";

export const modalidadesLabels: Record<ModalidadeParceria, string> = {
  cota_fixa: "Cota fixa",
  permuta_anual: "Permuta anual",
  permuta_grande_evento: "Permuta por grande evento",
};

export const opcoesPermutaLabels: Record<OpcaoPermuta, string> = {
  agua: "Água anual",
  alimentos: "Alimentos",
  bebidas: "Bebidas",
  estrutura: "Estrutura para evento",
  divulgacao: "Divulgação",
  servicos: "Serviços",
  brindes: "Brindes",
  outra: "Outra permuta",
};

// 🚨 Mock data. Em uma aplicação real, isso virá de uma API.
export const cotasIniciais: CotaParceria[] = [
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
