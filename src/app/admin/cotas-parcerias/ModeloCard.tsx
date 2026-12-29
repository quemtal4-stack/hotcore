// Em: src/app/admin/cotas-parcerias/ModeloCard.tsx
interface ModeloCardProps {
  tipo: string;
  titulo: string;
  descricao: string;
  cor: "red" | "blue" | "yellow";
  onClick: () => void;
}

const colorThemes = {
  red: { ring: "ring-red-100", text: "text-red-700" },
  blue: { ring: "ring-blue-100", text: "text-blue-700" },
  yellow: { ring: "ring-yellow-200", text: "text-yellow-700" },
};

export function ModeloCard({ tipo, titulo, descricao, cor, onClick }: ModeloCardProps) {
  const theme = colorThemes[cor];
  
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-[2rem] bg-white p-5 text-left shadow-lg transition hover:-translate-y-1 hover:shadow-xl ${theme.ring}`}
    >
      <p className={`text-xs font-black uppercase tracking-[0.25em] ${theme.text}`}>
        {tipo}
      </p>
      <h2 className="mt-2 text-xl font-black">{titulo}</h2>
      <p className="mt-2 text-sm font-bold text-gray-600">{descricao}</p>
    </button>
  );
}
