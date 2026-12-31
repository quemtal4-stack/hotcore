// Em: src/components/admin/AtividadeRecenteItem.tsx
import { ShoppingCart, HeartHandshake } from "lucide-react";
import { formatarData } from "@/lib/formatters";

// Tipo compartilhado para os dados de atividade, importado pela página do painel
export type Atividade = {
  id: string;
  tipo: "pedido" | "membro";
  titulo: string;
  descricao: string;
  data: string;
};

interface AtividadeRecenteItemProps {
  item: Atividade;
}

const config = {
  pedido: {
    icon: ShoppingCart,
    bgColor: "bg-blue-100",
    textColor: "text-blue-700",
  },
  membro: {
    icon: HeartHandshake,
    bgColor: "bg-green-100",
    textColor: "text-green-700",
  },
};

export function AtividadeRecenteItem({ item }: AtividadeRecenteItemProps) {
  const Icon = config[item.tipo].icon;
  const bgColor = config[item.tipo].bgColor;
  const textColor = config[item.tipo].textColor;
  
  return (
    <li className="flex items-start gap-4 border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
      <div className={`mt-1 flex-shrink-0 rounded-full p-2.5 ${bgColor} ${textColor}`}>
        <Icon size={20} />
      </div>
      <div className="flex-grow">
        <p className="font-bold text-gray-800">{item.titulo}</p>
        <p className="text-sm text-gray-500">{item.descricao}</p>
      </div>
      <div className="flex-shrink-0 text-right">
        <p className="text-xs font-bold text-gray-500">{formatarData(item.data, "curto")}</p>
      </div>
    </li>
  );
}
