// Em: src/hooks/useVoluntariosAdmin.ts
import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner"; // Usaremos toast para feedback, é mais elegante que alert()

// Reutilizando o tipo que já tínhamos, ele é perfeito.
export type Voluntario = {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  cidade: string;
  data_nascimento?: string | null;
  disponibilidade?: string | null;
  habilidades?: string | null;
  mensagem?: string | null;
  status: string;
  created_at: string;
  inscricoes_count?: number;
};

// O cérebro da nossa página de admin de voluntários.
export function useVoluntariosAdmin() {
  // --- Estados Internos ---
  const [voluntarios, setVoluntarios] = useState<Voluntario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // --- Estados dos Filtros ---
  const [busca, setBusca] = useState("");
  const [statusFiltro, setStatusFiltro] = useState<string>("todos");

  // --- Função de Fetch (agora com filtros) ---
  const fetchVoluntarios = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Constrói a URL com os parâmetros de busca
      const params = new URLSearchParams();
      if (busca) params.set("q", busca);
      if (statusFiltro !== "todos") params.set("status", statusFiltro);

      const response = await fetch(`/api/admin/voluntarios?${params.toString()}`);
      if (!response.ok) throw new Error("Falha ao carregar voluntários.");
      
      const data = await response.json();
      setVoluntarios(data.voluntarios || []);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro desconhecido.";
      setError(message);
      toast.error("Erro ao buscar voluntários", { description: message });
    } finally {
      setLoading(false);
    }
  }, [busca, statusFiltro]);

  // Efeito que re-executa a busca quando os filtros mudam
  useEffect(() => {
    // Um debounce simples para não fazer uma requisição a cada tecla digitada
    const timerId = setTimeout(() => {
      fetchVoluntarios();
    }, 300); // Aguarda 300ms após o usuário parar de digitar

    return () => clearTimeout(timerId);
  }, [fetchVoluntarios]);

  // --- Função de Mutação com Optimistic Update ---
  const atualizarStatus = async (id: string, novoStatus: string) => {
    const voluntarioOriginal = voluntarios.find(v => v.id === id);
    if (!voluntarioOriginal || voluntarioOriginal.status === novoStatus) return;

    // 1. Atualização Otimista: Mude a UI imediatamente
    const voluntariosAnteriores = [...voluntarios];
    setVoluntarios(vols => vols.map(v => v.id === id ? { ...v, status: novoStatus } : v));
    toast.success(`Voluntário ${voluntarioOriginal.nome.split(' ')[0]} atualizado para "${novoStatus}".`);

    try {
      // 2. Chame a API em segundo plano
      const response = await fetch(`/api/admin/voluntarios/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: novoStatus }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Falha na API ao atualizar status.");
      }
      
      // A API confirmou, não precisamos fazer nada.

    } catch (error) {
      // 3. Reversão: Se a API falhar, desfaça a mudança na UI e avise o usuário.
      toast.error("Falha ao atualizar status", {
        description: `O status de ${voluntarioOriginal.nome} não pôde ser alterado.`,
      });
      setVoluntarios(voluntariosAnteriores);
    }
  };

  // --- Contrato do Hook: O que ele expõe para o componente ---
  return {
    voluntarios,
    loading,
    error,
    busca,
    setBusca,
    statusFiltro,
    setStatusFiltro,
    atualizarStatus,
    refetch: fetchVoluntarios, // Expõe uma função para recarregar manualmente se necessário
  };
}
