// Constantes de Valor e Impacto
export const VALOR_PADRAO_CAMISA_EVENTO = 69.9;
export const INGRESSOS_SIMBOLICOS_POR_CAMISA = 3;
export const KG_ALIMENTOS_POR_CAMISA = 3;

// Tipos de Dados
export type TamanhoCamisa = "P" | "M" | "G" | "GG" | "XG";

export type CamisaEvento = {
  id: string;
  titulo: string;
  projeto: string;
  descricao: string;
  imagem: string;
  valor: number;
  limite?: number;
  dataEvento: string;
  localRetirada: string;
  observacaoRetirada: string;
};

// Lista de Camisas
export const CAMISAS_EVENTOS: CamisaEvento[] = [
  {
    id: "camisa-hot-dogueres-salva-vidas-2027",
    titulo: "Camisa Hot Dogueres Salva Vidas",
    projeto: "FUTURO",
    descricao: "Camisa oficial do projeto. A compra será feita pelo site e a retirada acontecerá no local do evento.",
    imagem: "/camisas/camisa-gastronomia-que-salva-vidas.png",
    valor: VALOR_PADRAO_CAMISA_EVENTO,
    dataEvento: "2027-01-25T17:00:00-03:00",
    localRetirada: "Local do evento — endereço será confirmado na página oficial.",
    observacaoRetirada: "Retirada mediante conferência de nome completo, CPF, telefone e tamanho informado na compra.",
  },
  {
    id: "camisa-gastronomia-que-salva-vidas-hemose-2027",
    titulo: "Camisa Gastronomia que Salva Vidas",
    projeto: "FUTURO",
    descricao: "Camisa oficial da ação Gastronomia que Salva Vidas. Entrega no evento, sem venda em dinheiro no local.",
    imagem: "/camisas/camisa-gastronomia-que-salva-vidas.png",
    valor: VALOR_PADRAO_CAMISA_EVENTO,
    dataEvento: "2027-03-30T17:00:00-03:00",
    localRetirada: "Local do evento a definir — ponto de retirada será informado.",
    observacaoRetirada: "Leve documento com CPF para conferência. A retirada será feita pela lista gerada no site.",
  },
  // ... adicione as outras camisas aqui se houver mais
  {
    id: "camisa-corrida-apoiando-avosos-2027",
    titulo: "Camisa Corrida Apoiando AVOSOS",
    projeto: "Corrida Apoiando AVOSOS",
    descricao: "Camisa oficial da corrida. Poderá fazer parte do kit atleta, conforme autorização e organização do evento.",
    imagem: "/camisas/camisa-ecossistema-hot-dogueres-apresentacao.png",
    valor: 89.9,
    limite: 3000,
    dataEvento: "2027-05-25T06:00:00-03:00",
    localRetirada: "Retirada em local autorizado pela organização da corrida ou no dia do evento.",
    observacaoRetirada: "A retirada será feita por nome, CPF, telefone e tamanho. Não haverá venda em dinheiro na entrega.",
  },
  {
    id: "camisa-segunda-corrida-apoiando-avosos-2027",
    titulo: "Camisa Segunda Corrida Apoiando AVOSOS",
    projeto: "Segunda Corrida Apoiando AVOSOS",
    descricao: "Segundo modelo anual da corrida. Valor e limite poderão ser ajustados conforme o kit atleta.",
    imagem: "/camisas/camisa-gastronomia-que-salva-vidas.png",
    valor: 99.9,
    limite: 3000,
    dataEvento: "2027-08-25T06:00:00-03:00",
    localRetirada: "Retirada em local autorizado pela organização da corrida ou no dia do evento.",
    observacaoRetirada: "Compra somente pelo site. A entrega será organizada por lista com nome, CPF, telefone e tamanho.",
  },
  {
    id: "camisa-corrida-aventura-primeira-2027",
    titulo: "Camisa Corrida de Aventura",
    projeto: "Corrida de Aventura",
    descricao: "Camisa para participantes da corrida de aventura. Quantidade reduzida por causa da logística e deslocamento.",
    imagem: "/camisas/camisa-ecossistema-hot-dogueres-apresentacao.png",
    valor: 129.9,
    limite: 300,
    dataEvento: "2027-09-25T06:00:00-03:00",
    localRetirada: "Retirada no ponto de encontro oficial da corrida de aventura.",
    observacaoRetirada: "Produto limitado aos participantes. A conferência será feita por nome, CPF, telefone e tamanho.",
  },
  {
    id: "camisa-festival-250-metros-2027",
    titulo: "Camisa Festival 250 Metros",
    projeto: "Festival 250 Metros",
    descricao: "Camisa oficial do festival. Modelo, valor e tamanhos poderão ser atualizados conforme o evento.",
    imagem: "/camisas/camisa-gastronomia-que-salva-vidas.png",
    valor: 69.9,
    dataEvento: "2027-11-25T16:00:00-03:00",
    localRetirada: "Retirada no local oficial do Festival 250 Metros.",
    observacaoRetirada: "A retirada será feita no evento mediante conferência do cadastro realizado na compra.",
  },
];
