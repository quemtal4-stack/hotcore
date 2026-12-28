// Em: src/lib/prisma.ts (Versão Recomendada e Combinada)
import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

// Sua configuração global para o singleton, que já funciona bem.
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

// Otimização para o adaptador: criar um pool de conexões.
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter, // <-- Usando o adaptador para ser "serverless-ready"
    log: // <-- Mantendo sua excelente configuração de log
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
