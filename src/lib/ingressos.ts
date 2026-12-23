import { ingressos } from "@/data/ingressos";

export { ingressos };

export {
  formatarMoeda,
  formatarNumero,
  formatarData,
  formatarDataHora,
} from "@/lib/formatters";

type Ingresso = (typeof ingressos)[number];

export function buscarIngressoPorId(id: string) {
  return ingressos.find((ingresso) => String(ingresso.id) === String(id));
}


export function calcularTotalIngressosDisponiveis() {
  return ingressos.reduce((total, ingresso) => {
    return total + ingresso.quantidade;
  }, 0);
}

export function calcularPotencialTotalAlimentosKg() {
  return ingressos.reduce((total, ingresso) => {
    return total + ingresso.quantidade * ingresso.alimentoKg;
  }, 0);
}
