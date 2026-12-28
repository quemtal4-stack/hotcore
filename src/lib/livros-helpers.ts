// Em: src/lib/livros-helpers.ts (Novo)
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { CategoriaLivro } from "@/generated/prisma/client";

// Mapeia o enum do Prisma para uso no Zod
const categoriasValidas = Object.values(CategoriaLivro) as [string, ...string[]];

// Schema para validar os parâmetros de query da rota GET
export const LivrosQuerySchema = z.object({
   categoria: z.nativeEnum(CategoriaLivro).optional(),
  disponivel: z
    .preprocess((val) => String(val) !== "false", z.boolean())
    .default(true),
});

// Tipagem inferida a partir do schema para uso interno
type LivrosQuery = z.infer<typeof LivrosQuerySchema>;

/**
 * Busca livros no banco de dados com base nos filtros fornecidos.
 * @param {LivrosQuery} query - Os parâmetros de busca já validados.
 * @returns {Promise<Array<object>>} Uma lista de livros.
 */
export async function buscarLivros(query: LivrosQuery) {
  const { categoria, disponivel: somenteDisponiveis } = query;

  const livros = await prisma.livros.findMany({
    where: {
      // Condição para categoria, se fornecida
      ...(categoria && { categoria }),
      
      // Condição para disponibilidade
      ...(somenteDisponiveis && {
        OR: [
          { disponivel: true },
          // Inclui livros cuja data de lançamento já passou
          { data_lancamento: { lte: new Date() } },
        ],
      }),
    },
    orderBy: [
      { categoria: "asc" },
      { numero_edicao: "asc" }
    ],
  });

  return livros;
}
