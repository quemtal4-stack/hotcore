// Em: src/components/PainelImpactoAcumulado.tsx

import {
  FaHeartbeat,
  FaPaw,
  FaRecycle,
  FaTree,
  FaUniversity,
  FaBook,
  FaBoxOpen,
} from "react-icons/fa";

// --- DADOS PARA ATUALIZAÇÃO MANUAL ---
// Fábio, é aqui que você pode atualizar os números sempre que tiver novos dados.
const dadosDeImpacto = [
  {
    icone: <FaHeartbeat />,
    valor: "60",
    descricao: "Doações de Sangue Extras",
    cor: "vermelho",
  },
  {
    icone: <FaPaw />,
    valor: "1.200 kg",
    descricao: "Ração para Animais",
    cor: "azul",
  },
  {
    icone: <FaRecycle />,
    valor: "350 kg",
    descricao: "Lixo Reciclado",
    cor: "verde",
  },
  {
    icone: <FaTree />,
    valor: "85",
    descricao: "Árvores Plantadas",
    cor: "verde",
  },
  {
    icone: <FaUniversity />,
    valor: "12",
    descricao: "Instituições Ajudadas",
    cor: "amarelo",
  },
  {
    icone: <FaBook />,
    valor: "400",
    descricao: "Livros Arrecadados",
    cor: "roxo",
  },
  {
    icone: <FaBoxOpen />,
    valor: "650",
    descricao: "Brinquedos Doados",
    cor: "laranja",
  },
] as const;

// --- Tipagem e Sub-componente para o Card Individual ---
type ImpactoCardProps = (typeof dadosDeImpacto)[number];

function ImpactoCard({ icone, valor, descricao, cor }: ImpactoCardProps) {
  const temasDeCor = {
    vermelho: "from-red-50 to-red-100 text-vermelho-hotdogueres ring-red-200",
    azul: "from-blue-50 to-blue-100 text-azul-hotdogueres ring-blue-200",
    verde: "from-green-50 to-green-100 text-verde-hotdogueres ring-green-200",
    amarelo: "from-yellow-50 to-yellow-100 text-amarelo-hotdogueres ring-yellow-200",
    roxo: "from-purple-50 to-purple-100 text-roxo-hotdogueres ring-purple-200",
    laranja: "from-orange-50 to-orange-100 text-orange-500 ring-orange-200",
  };

  return (
    <div
      className={`flex transform flex-col items-center justify-center gap-2 rounded-3xl bg-gradient-to-br p-6 text-center shadow-lg ring-1 transition-transform hover:-translate-y-1 hover:shadow-2xl ${temasDeCor[cor]}`}
    >
      <div className="text-4xl">{icone}</div>
      <p className="text-4xl font-black text-gray-900">{valor}</p>
      <p className="text-sm font-bold leading-tight">{descricao}</p>
    </div>
  );
}

// --- Sub-componente para o Skeleton do Card ---
function ImpactoCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col items-center justify-center gap-2 rounded-3xl bg-gray-100 p-6 text-center">
      <div className="h-10 w-10 rounded-full bg-gray-200"></div>
      <div className="h-10 w-24 rounded-md bg-gray-200"></div>
      <div className="h-5 w-32 rounded-md bg-gray-200"></div>
    </div>
  );
}

// --- Componente Principal ---
interface PainelImpactoAcumuladoProps {
  loading?: boolean;
}

export default function PainelImpactoAcumulado({
  loading = false,
}: PainelImpactoAcumuladoProps) {
  return (
    <section id="impacto-acumulado" className="scroll-mt-20">
      <header className="text-center">
        <h2 className="text-3xl font-bold text-gray-800">Nosso Impacto em Números</h2>
        <p className="mt-2 text-lg text-gray-600">
          Cada ação, cada ingresso, cada voluntário gera resultados reais.
        </p>
      </header>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-7">
        {loading
          ? dadosDeImpacto.map((item) => <ImpactoCardSkeleton key={item.descricao} />)
          : dadosDeImpacto.map((item) => <ImpactoCard key={item.descricao} {...item} />)}
      </div>
    </section>
  );
}
