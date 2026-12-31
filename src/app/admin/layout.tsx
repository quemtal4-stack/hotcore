// Em: src/app/layout.tsx (Corrigido)
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { Inter } from "next/font/google"; // 1. Importado a fonte
import RegistrarAcessoPagina from "@/components/RegistrarAcessoPagina";
import "./globals.css";

// 2. Instanciado a fonte fora do componente para ser global
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hot Dogueres",
  description: "Sistema Hot Dogueres",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="pt-BR">
      {/* 3. Aplicado a classe da fonte globalmente ao body */}
      <body className={inter.className}>
        <Suspense fallback={null}>
          <RegistrarAcessoPagina />
        </Suspense>

        {children}
      </body>
    </html>
  );
}
  