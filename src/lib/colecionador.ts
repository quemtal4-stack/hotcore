import { supabaseAdmin } from "@/lib/supabase-admin";

export const ANO_COLECAO = 2028;

export type StatusIngressoColecionador = "pendente" | "aprovado" | "cancelado";

export type CriarPastaColecionadorParams = {
  cpf: string;
  nome?: string;
  email?: string;
  telefone?: string;
  tipo?: string;
  ingressos?: number;
  sextoIngresso?: boolean;
  quantidadeTotal?: number;
  externalReference?: string;
  status?: StatusIngressoColecionador;
  valor?: number;
};

export function limparNumero(valor: string) {
  return String(valor || "").replace(/\D/g, "");
}

export const ingressosColecaoBase = [
  {
    id: "ingresso-01",
    titulo: `Ingresso 01 ${ANO_COLECAO}`,
    descricao: `Primeiro ingresso da Coleção Especial ${ANO_COLECAO}.`,
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-01-${ANO_COLECAO}.png`,
    tag: `Coleção ${ANO_COLECAO}`,
    especial: false,
  },
  {
    id: "ingresso-02",
    titulo: `Ingresso 02 ${ANO_COLECAO}`,
    descricao: `Segundo ingresso da Coleção Especial ${ANO_COLECAO}.`,
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-02-${ANO_COLECAO}.png`,
    tag: `Coleção ${ANO_COLECAO}`,
    especial: false,
  },
  {
    id: "ingresso-03",
    titulo: `Ingresso 03 ${ANO_COLECAO}`,
    descricao: `Terceiro ingresso da Coleção Especial ${ANO_COLECAO}.`,
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-03-${ANO_COLECAO}.png`,
    tag: `Coleção ${ANO_COLECAO}`,
    especial: false,
  },
  {
    id: "ingresso-04",
    titulo: `Ingresso 04 ${ANO_COLECAO}`,
    descricao: `Quarto ingresso da Coleção Especial ${ANO_COLECAO}.`,
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-04-${ANO_COLECAO}.png`,
    tag: `Coleção ${ANO_COLECAO}`,
    especial: false,
  },
  {
    id: "ingresso-05",
    titulo: `Ingresso 05 ${ANO_COLECAO}`,
    descricao: `Quinto ingresso da Coleção Especial ${ANO_COLECAO}.`,
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-05-${ANO_COLECAO}.png`,
    tag: `Coleção ${ANO_COLECAO}`,
    especial: false,
  },
  {
    id: "ingresso-06",
    titulo: `Ingresso 06 ${ANO_COLECAO}`,
    descricao: `Sexto ingresso da Coleção Especial ${ANO_COLECAO}.`,
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-06-${ANO_COLECAO}.png`,
    tag: `Coleção ${ANO_COLECAO}`,
    especial: false,
  },
  {
    id: "ingresso-eternizados",
    titulo: `Eternizados ${ANO_COLECAO}`,
    descricao:
      "Ingresso especial para quem desbloqueia a peça mais exclusiva da coleção.",
    imagem: `/ingressos/${ANO_COLECAO}/ingresso-eternizados-${ANO_COLECAO}.png`,
    tag: `Ingresso oficial ${ANO_COLECAO}`,
    especial: true,
  },
];

function selecionarIngressosDaCompra(
  quantidadeIngressos: number,
  sextoIngresso: boolean,
) {
  const quantidadeSegura = Math.min(
    Math.max(Math.floor(Number(quantidadeIngressos) || 1), 1),
    5,
  );

  const selecionados = ingressosColecaoBase.slice(0, quantidadeSegura);

  if (sextoIngresso) {
    const eternizado = ingressosColecaoBase.find(
      (ingresso) => ingresso.id === "ingresso-eternizados",
    );

    if (eternizado) {
      selecionados.push(eternizado);
    }
  }

  return selecionados;
}

async function criarOuAtualizarPastaSemOnConflict({
  cpfLimpo,
  nome,
  email,
  telefone,
}: {
  cpfLimpo: string;
  nome?: string;
  email?: string;
  telefone?: string;
}) {
  const agora = new Date().toISOString();

  const { data: pastasExistentes, error: erroBusca } = await supabaseAdmin
    .from("colecionador_pastas")
    .select("*")
    .eq("cpf", cpfLimpo)
    .order("updated_at", { ascending: false })
    .limit(1);

  if (erroBusca) {
    throw new Error(erroBusca.message || "Erro ao buscar pasta do colecionador.");
  }

  const pastaExistente = pastasExistentes?.[0];

  if (pastaExistente?.id) {
    const { data: pastaAtualizada, error: erroAtualizar } = await supabaseAdmin
      .from("colecionador_pastas")
      .update({
        nome: nome || pastaExistente.nome || null,
        email: email || pastaExistente.email || null,
        telefone: telefone || pastaExistente.telefone || null,
        updated_at: agora,
      })
      .eq("id", pastaExistente.id)
      .select("*")
      .single();

    if (erroAtualizar || !pastaAtualizada) {
      throw new Error(
        erroAtualizar?.message || "Erro ao atualizar pasta do colecionador.",
      );
    }

    return pastaAtualizada;
  }

  const { data: pastaCriada, error: erroCriar } = await supabaseAdmin
    .from("colecionador_pastas")
    .insert({
      cpf: cpfLimpo,
      nome: nome || null,
      email: email || null,
      telefone: telefone || null,
      created_at: agora,
      updated_at: agora,
    })
    .select("*")
    .single();

  if (erroCriar || !pastaCriada) {
    throw new Error(erroCriar?.message || "Erro ao criar pasta do colecionador.");
  }

  return pastaCriada;
}

async function salvarIngressoSemOnConflict(registro: {
  pasta_id: string;
  external_reference: string;
  ingresso_id: string;
  titulo: string;
  descricao: string;
  imagem: string;
  tag: string;
  especial: boolean;
  quantidade: number;
  status: StatusIngressoColecionador;
  metadata: Record<string, unknown>;
  updated_at: string;
}) {
  const { data: existentes, error: erroBusca } = await supabaseAdmin
    .from("colecionador_ingressos")
    .select("id,nome_eternizado")
    .eq("pasta_id", registro.pasta_id)
    .eq("external_reference", registro.external_reference)
    .eq("ingresso_id", registro.ingresso_id)
    .limit(1);

  if (erroBusca) {
    throw new Error(erroBusca.message || "Erro ao buscar ingresso da pasta.");
  }

  const ingressoExistente = existentes?.[0];

  if (ingressoExistente?.id) {
    const { error: erroAtualizar } = await supabaseAdmin
      .from("colecionador_ingressos")
      .update({
        titulo: registro.titulo,
        descricao: registro.descricao,
        imagem: registro.imagem,
        tag: registro.tag,
        especial: registro.especial,
        quantidade: registro.quantidade,
        status: registro.status,
        metadata: registro.metadata,
        updated_at: registro.updated_at,
      })
      .eq("id", ingressoExistente.id);

    if (erroAtualizar) {
      throw new Error(
        erroAtualizar.message || "Erro ao atualizar ingresso na pasta.",
      );
    }

    return;
  }

  const { error: erroInserir } = await supabaseAdmin
    .from("colecionador_ingressos")
    .insert(registro);

  if (erroInserir) {
    throw new Error(erroInserir.message || "Erro ao salvar ingresso na pasta.");
  }
}

export async function criarOuAtualizarPastaColecionador({
  cpf,
  nome,
  email,
  telefone,
  tipo,
  ingressos = 1,
  sextoIngresso = false,
  quantidadeTotal,
  externalReference,
  status = "pendente",
  valor,
}: CriarPastaColecionadorParams) {
  const cpfLimpo = limparNumero(cpf);

  if (cpfLimpo.length !== 11) {
    throw new Error("CPF inválido para criar pasta do colecionador.");
  }

  if (tipo === "hot-dog-day") {
    return {
      pasta: null,
      ingressos: [],
      ignorado: true,
      motivo: "Hot Dog Day não gera pasta de ingressos colecionáveis.",
    };
  }

  const pasta = await criarOuAtualizarPastaSemOnConflict({
    cpfLimpo,
    nome,
    email,
    telefone,
  });

  const modelos = selecionarIngressosDaCompra(ingressos, sextoIngresso);
  const agora = new Date().toISOString();
  const referencia = externalReference || `manual-${cpfLimpo}-${Date.now()}`;

  const registros = modelos.map((ingresso) => ({
    pasta_id: pasta.id,
    external_reference: referencia,
    ingresso_id: ingresso.id,
    titulo: ingresso.titulo,
    descricao: ingresso.descricao,
    imagem: ingresso.imagem,
    tag: ingresso.tag,
    especial: ingresso.especial,
    quantidade: 1,
    status,
    metadata: {
      tipo: tipo || "ingresso-solidario-colecionavel",
      quantidadeTotal: quantidadeTotal || modelos.length,
      valor: valor || null,
      anoColecao: ANO_COLECAO,
    },
    updated_at: agora,
  }));

  for (const registro of registros) {
    await salvarIngressoSemOnConflict(registro);
  }

  return {
    pasta,
    ingressos: registros,
    ignorado: false,
  };
}

export async function buscarPastaColecionadorPorCpf(cpf: string) {
  const cpfLimpo = limparNumero(cpf);

  if (cpfLimpo.length !== 11) {
    throw new Error("CPF inválido.");
  }

  const { data: pastas, error: erroPasta } = await supabaseAdmin
    .from("colecionador_pastas")
    .select("*")
    .eq("cpf", cpfLimpo)
    .order("updated_at", { ascending: false })
    .limit(1);

  if (erroPasta) {
    throw new Error(erroPasta.message || "Erro ao buscar pasta.");
  }

  const pasta = pastas?.[0];

  if (!pasta) {
    return {
      pasta: null,
      ingressos: [],
    };
  }

  const { data: ingressos, error: erroIngressos } = await supabaseAdmin
    .from("colecionador_ingressos")
    .select("*")
    .eq("pasta_id", pasta.id)
    .order("created_at", { ascending: true });

  if (erroIngressos) {
    throw new Error(erroIngressos.message || "Erro ao buscar ingressos.");
  }

  return {
    pasta,
    ingressos: ingressos || [],
  };
}

export async function atualizarNomeEternizadoPorCpf(
  cpf: string,
  nomeEternizado: string,
) {
  const cpfLimpo = limparNumero(cpf);

  if (cpfLimpo.length !== 11) {
    throw new Error("CPF inválido.");
  }

  const { data: pastas, error: erroPasta } = await supabaseAdmin
    .from("colecionador_pastas")
    .select("id")
    .eq("cpf", cpfLimpo)
    .order("updated_at", { ascending: false })
    .limit(1);

  if (erroPasta) {
    throw new Error(erroPasta.message || "Erro ao buscar pasta.");
  }

  const pasta = pastas?.[0];

  if (!pasta) {
    throw new Error("Pasta não encontrada.");
  }

  const { error } = await supabaseAdmin
    .from("colecionador_ingressos")
    .update({
      nome_eternizado: nomeEternizado.trim(),
      updated_at: new Date().toISOString(),
    })
    .eq("pasta_id", pasta.id)
    .eq("especial", true);

  if (error) {
    throw new Error(error.message || "Erro ao atualizar nome eternizado.");
  }

  return true;
}

export async function atualizarStatusColecaoPorReferencia(
  externalReference: string,
  status: StatusIngressoColecionador,
) {
  if (!externalReference) {
    throw new Error("Referência externa não informada.");
  }

  const { error } = await supabaseAdmin
    .from("colecionador_ingressos")
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("external_reference", externalReference);

  if (error) {
    throw new Error(error.message || "Erro ao atualizar status da coleção.");
  }

  return true;
}
