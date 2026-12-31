// Em: src/components/admin/AtividadeRecenteItem.tsx
import { ShoppingCart, Heart } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export interface Atividade {
  id: string;
  tipo: 'pedido' | 'membro';
  titulo: string;
  descricao: string;
  data: string;
}

interface IconMap {
  [key: string]: {
    icon: React.ElementType;
    className: string;
  };
}

const iconMap: IconMap = {
  pedido: { icon: ShoppingCart, className: "bg-blue-100 text-blue-600" },
  membro: { icon: Heart, className: "bg-green-100 text-green-600" },
};

export function AtividadeRecenteItem({ item }: { item: Atividade }) {
  const { icon: Icone, className } = iconMap[item.tipo] || iconMap.pedido;

  const tempoAtras = formatDistanceToNow(new Date(item.data), {
    addSuffix: true,
    locale: ptBR,
  });

  return (
    <li className="flex items-start gap-4">
      <div className={`mt-1 flex-shrink-0 rounded-full p-2.5 ${className}`}>
        <Icone size={20} />
      </div>
      <div className="flex-grow">
        <p className="font-bold text-slate-800">{item.titulo}</p>
        <p className="text-sm text-slate-500">{item.descricao}</p>
      </div>
      <p className="flex-shrink-0 text-xs font-medium text-slate-500">{tempoAtras}</p>
    </li>
  );
}
