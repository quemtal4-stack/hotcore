// Em: src/lib/impacto-helpers.ts

import { z } from "zod";

// --- DADOS PARA ATUALIZAÇÃO MANUAL ---
// Fábio, aqui é o novo local para atualizar os números de impacto.
// Adicionei a propriedade 'tema' para controlar as cores dos cards.
const indicadoresManuais = [
  { icone: "familias", valor: "60", titulo: "Doações de Sangue Extras", tema: "gray" },
  { icone: "reciclagem", valor: "350 kg", titulo: "Lixo Reciclado", tema: "emerald" },
  { icone: "arvores", valor: "85", titulo: "Árvores Plantadas", tema: "green" },
  { icone: "instituicoes", valor: "12", titulo: "Instituições Ajudadas", tema: "yellow" },
  { icone: "livros", valor: "400", titulo: "Livros Arrecadados", tema: "blue" },
  { icone: "brinquedos", valor: "650", titulo: "Brinquedos Doados", tema: "gray" },
];

const acoesManuais = [
  { titulo: "Campanha de alimentos", status: "Em andamento" },
  { titulo: "Apoio a animais de rua", status: "Planejamento" },
  { titulo: "Doação vinculada ao Plano Eternizado", status: "Ativo" },
];

// --- LÓGICA AUTOMÁTICA (a partir dos seus helpers) ---

const numeroCoerce = z.coerce.number().default(0);
const PedidoSchema = z.object({
  valor_total: numeroCoerce,
  total_pedido: numeroCoerce,
  total_produtos: numeroCoerce,
  kg_alimentos: numeroCoerce,
  quantidade: numeroCoerce,
  metadata: z.object({}).catchall(z.unknown()).nullish(),
});

type Pedido = z.infer<typeof PedidoSchema>;

function obterValorPedido(pedido: Pedido): number {
  const metadata = (pedido.metadata || {}) as Record<string, unknown>;
  return (
    pedido.valor_total || pedido.total_pedido || pedido.total_produtos ||
    numeroCoerce.parse(metadata.valor_total) || numeroCoerce.parse(metadata.valor)
  );
}

function obterKgAlimentos(pedido: Pedido): number {
    const metadata = (pedido.metadata || {}) as Record<string, unknown>;
    const kg = pedido.kg_alimentos || numeroCoerce.parse(metadata.kg_alimentos) || numeroCoerce.parse(metadata.kg);
    return kg > 0 ? kg : (pedido.quantidade > 0 ? pedido.quantidade : 0);
}

function processarPedidosImpacto(pedidosRaw: unknown[]) {
  const pedidosValidos = z.array(PedidoSchema).safeParse(pedidosRaw);
  if (!pedidosValidos.success) {
    throw new Error("Dados de pedidos do Supabase são inválidos para cálculo de impacto.");
  }
  let totalArrecadado = 0, totalAlimentos = 0, totalRacao = 0; // Adicionado Ração
  for (const pedido of pedidosValidos.data) {
    totalArrecadado += obterValorPedido(pedido);
    
    // Separa a lógica para ração e alimentos
    const textoBusca = JSON.stringify(pedido).toLowerCase();
    if (textoBusca.includes("racao") || textoBusca.includes("ração") || textoBusca.includes("pet")) {
      totalRacao += obterKgAlimentos(pedido);
    } else {
      totalAlimentos += obterKgAlimentos(pedido);
    }
  }
  return { doacoes_brl: totalArrecadado, alimentos_kg: totalAlimentos, racao_kg: totalRacao };
}

// --- FUNÇÃO PRINCIPAL EXPORTADA ---

export async function getDadosDeImpacto(pedidos: unknown[]) {
  const { alimentos_kg, racao_kg } = processarPedidosImpacto(pedidos);

  // Formata os valores calculados
  const kgFormatado = `${new Intl.NumberFormat("pt-BR").format(alimentos_kg)} kg`;
  const racaoFormatada = `${new Intl.NumberFormat("pt-BR").format(racao_kg)} kg`;

  // Combina os dados automáticos com os manuais, incluindo os temas
  const indicadoresFinais = [
    { icone: "cestas", valor: kgFormatado, titulo: "Alimentos Arrecadados", tema: "green" },
    { icone: "animais", valor: racaoFormatada, titulo: "Ração para Animais", tema: "blue" },
    ...indicadoresManuais
  ];
  
  return { 
    indicadores: indicadoresFinais, 
    acoes: acoesManuais 
  };
}
