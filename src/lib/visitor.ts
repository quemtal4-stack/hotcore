const CHAVE_VISITANTE = "hotdogueres_visitante_id";

/**
 * Gera um ID único para o visitante, usando a API nativa Crypto quando disponível.
 * @returns {string} Um ID de visitante único.
 */
function gerarVisitanteId(): string {
  // A melhor opção: API de criptografia nativa do navegador
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  // Fallback para navegadores mais antigos ou ambientes sem a API Crypto
  const fallbackId = `visitante-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
  return fallbackId;
}

/**
 * Obtém o ID do visitante salvo no localStorage. Se não existir,
 * gera um novo, salva e o retorna.
 * @returns {string} O ID de visitante único para a sessão do navegador.
 */
export function obterVisitanteId(): string {
  // Se estiver no servidor (Server-Side Rendering), não faz nada.
  if (typeof window === "undefined") {
    return "";
  }

  try {
    const visitanteSalvo = window.localStorage.getItem(CHAVE_VISITANTE);

    if (visitanteSalvo) {
      return visitanteSalvo;
    }

    const novoVisitanteId = gerarVisitanteId();
    window.localStorage.setItem(CHAVE_VISITANTE, novoVisitanteId);
    return novoVisitanteId;

  } catch (error) {
    // Em caso de erro (ex: localStorage desativado), gera um ID volátil.
    console.error("Não foi possível acessar o localStorage:", error);
    return gerarVisitanteId();
  }
}
