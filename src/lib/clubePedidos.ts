import { supabase } from "./supabaseClient";

export type IngressoSelecionado = {
  numero: number;
  quantidade: number;
};

export type CriarPedidoClubeParams = {
  cpf: string;
  nome: string;
  email: string;
  ingressos: IngressoSelecionado[];
  incluirEspecial?: boolean;
};

function limparCpf(cpf: string) {
  return String(cpf || "").replace(/\D/g, "");
}

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizarIngressos(ingressos: IngressoSelecionado[]) {
  return ingressos
    .map((item) => ({
      numero: Math.floor(Number(item.numero)),
      quantidade: Math.floor(Number(item.quantidade)),
    }))
    .filter((item) => {
      return (
        Number.isFinite(item.numero) &&
        Number.isFinite(item.quantidade) &&
        item.numero > 0 &&
        item.quantidade > 0
      );
    });
}

export async function criarPedidoClube({
  cpf,
  nome,
  email,
  ingressos,
  incluirEspecial = false,
}: CriarPedidoClubeParams) {
  const cpfLimpo = limparCpf(cpf);
  const nomeLimpo = String(nome || "").trim();
  const emailLimpo = String(email || "").trim().toLowerCase();

  const ingressosNormalizados = normalizarIngressos(ingressos || []);

  if (cpfLimpo.length !== 11) {
    throw new Error("CPF inválido.");
  }

  if (!nomeLimpo) {
    throw new Error("Nome é obrigatório.");
  }

  if (!emailLimpo) {
    throw new Error("E-mail é obrigatório.");
  }

  if (!validarEmail(emailLimpo)) {
    throw new Error("E-mail inválido.");
  }

  if (ingressosNormalizados.length === 0 && !incluirEspecial) {
    throw new Error("Selecione pelo menos um ingresso.");
  }

  const { data, error } = await supabase.rpc("criar_pedido_clube" as never, {
    p_cpf: cpfLimpo,
    p_nome: nomeLimpo,
    p_email: emailLimpo,
    p_ingressos: ingressosNormalizados,
    p_incluir_especial: incluirEspecial,
  } as never);

  if (error) {
    throw new Error(error.message || "Erro ao criar pedido do clube.");
  }

  return data;
}
