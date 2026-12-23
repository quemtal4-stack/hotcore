const fs = require("fs");
const path = require("path");

const root = process.cwd();

function existe(caminho) {
  return fs.existsSync(path.join(root, caminho));
}

function ler(caminho) {
  return fs.readFileSync(path.join(root, caminho), "utf8");
}

function titulo(texto) {
  console.log("");
  console.log("=".repeat(60));
  console.log(texto);
  console.log("=".repeat(60));
}

function ok(msg) {
  console.log("OK: " + msg);
}

function aviso(msg) {
  console.log("AVISO: " + msg);
}

function falta(msg) {
  console.log("FALTANDO: " + msg);
}

function verificarArquivo(caminho) {
  if (existe(caminho)) {
    ok(caminho);
    return true;
  }

  falta(caminho);
  return false;
}

function verificarConteudo(caminho, testes) {
  if (!existe(caminho)) {
    falta(caminho);
    return;
  }

  const conteudo = ler(caminho);

  ok(caminho);

  testes.forEach((teste) => {
    const passou =
      typeof teste.procurar === "string"
        ? conteudo.includes(teste.procurar)
        : teste.procurar.test(conteudo);

    if (passou) {
      ok("  " + teste.nome);
    } else {
      aviso("  " + teste.nome);
    }
  });
}

titulo("Verificando arquivos principais de configuração");

verificarConteudo("tailwind.config.ts", [
  {
    nome: "usa import type { Config } from tailwindcss",
    procurar: 'import type { Config } from "tailwindcss"',
  },
  {
    nome: "inclui src/app no content",
    procurar: "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  },
  {
    nome: "inclui src/components no content",
    procurar: "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  },
  {
    nome: "possui cores hotcore",
    procurar: "hotcore",
  },
  {
    nome: "exporta config como default",
    procurar: "export default config",
  },
]);

verificarConteudo("prisma.config.ts", [
  {
    nome: "usa defineConfig de prisma/config",
    procurar: 'import { defineConfig, env } from "prisma/config"',
  },
  {
    nome: "carrega .env.local",
    procurar: 'config({ path: ".env.local" })',
  },
  {
    nome: "carrega .env",
    procurar: 'config({ path: ".env" })',
  },
  {
    nome: "schema aponta para prisma/schema.prisma",
    procurar: 'schema: "prisma/schema.prisma"',
  },
  {
    nome: "usa DATABASE_URL",
    procurar: 'url: env("DATABASE_URL")',
  },
  {
    nome: "seed aponta para tsx prisma/seed.ts",
    procurar: 'seed: "tsx prisma/seed.ts"',
  },
]);

verificarConteudo("next.config.ts", [
  {
    nome: "usa tipo NextConfig",
    procurar: 'import type { NextConfig } from "next"',
  },
  {
    nome: "possui allowedDevOrigins",
    procurar: "allowedDevOrigins",
  },
  {
    nome: "inclui origem ngrok atual",
    procurar: "aftermost-rage-exuberant.ngrok-free.dev",
  },
  {
    nome: "exporta nextConfig como default",
    procurar: "export default nextConfig",
  },
]);

verificarConteudo("eslint.config.mjs", [
  {
    nome: "usa defineConfig",
    procurar: "defineConfig",
  },
  {
    nome: "usa globalIgnores",
    procurar: "globalIgnores",
  },
  {
    nome: "inclui core-web-vitals",
    procurar: "eslint-config-next/core-web-vitals",
  },
  {
    nome: "inclui eslint-config-next/typescript",
    procurar: "eslint-config-next/typescript",
  },
  {
    nome: "desativa react-hooks/set-state-in-effect",
    procurar: '"react-hooks/set-state-in-effect": "off"',
  },
  {
    nome: "desativa no-explicit-any",
    procurar: '"@typescript-eslint/no-explicit-any": "off"',
  },
  {
    nome: "ignora app-backup",
    procurar: "app-backup/**",
  },
]);

titulo("Verificando CLAUDE.md e AGENTS.md");

if (verificarArquivo("CLAUDE.md")) {
  const claude = ler("CLAUDE.md").trim();

  if (claude === "@AGENTS.md") {
    ok("CLAUDE.md aponta corretamente para @AGENTS.md");
  } else {
    aviso("CLAUDE.md existe, mas não está apenas com @AGENTS.md");
  }
}

verificarArquivo("AGENTS.md");

titulo("Verificando schema.prisma");

const schemaPath = path.join(root, "prisma", "schema.prisma");

if (!fs.existsSync(schemaPath)) {
  falta("prisma/schema.prisma");
} else {
  ok("prisma/schema.prisma");

  const schema = fs.readFileSync(schemaPath, "utf8");

  const modelVoluntariosMatch = schema.match(/model\s+voluntarios\s*\{([\s\S]*?)\n\}/);

  if (!modelVoluntariosMatch) {
    aviso("model voluntarios não encontrado no schema.prisma");
  } else {
    ok("model voluntarios encontrado");

    const modelBody = modelVoluntariosMatch[1];

    const camposVoluntarios = [
      "data_nascimento",
      "disponibilidade",
      "habilidades",
      "mensagem",
      "inscricoes_voluntariado",
    ];

    camposVoluntarios.forEach((campo) => {
      const regex = new RegExp("^\\s*" + campo + "\\s+", "m");

      if (regex.test(modelBody)) {
        ok("  campo " + campo);
      } else {
        falta("  campo " + campo);
      }
    });
  }

  const modelosImportantes = [
    "pedidos",
    "planos_clube",
    "ranking_pontuacoes",
    "parceiros_empresas",
  ];

  modelosImportantes.forEach((modelo) => {
    const regex = new RegExp("model\\s+" + modelo + "\\s*\\{", "m");

    if (regex.test(schema)) {
      ok("model " + modelo);
    } else {
      aviso("model " + modelo + " não encontrado");
    }
  });
}

titulo("Verificando arquivos proxy");

const arquivosProxy = [
  "proxy.ts",
  "proxy.js",
  "src/proxy.ts",
  "src/proxy.js",
  "app/proxy.ts",
  "app/proxy.js",
  "pages/api/proxy.ts",
  "pages/api/proxy.js",
];

arquivosProxy.forEach((arquivo) => {
  if (existe(arquivo)) {
    aviso("proxy encontrado: " + arquivo);
  } else {
    ok("não existe proxy em " + arquivo);
  }
});

titulo("Verificando rotas antigas ou suspeitas");

const rotasSuspeitas = [
  "app/api/mercado-pago/checkout/route.ts",
  "src/app/api/mercado-pago/checkout/route.ts",
  "app/checkoute/ingressos/page.tsx",
  "src/app/checkoute/ingressos/page.tsx",
];

rotasSuspeitas.forEach((rota) => {
  if (existe(rota)) {
    aviso("rota antiga/suspeita encontrada: " + rota);
  } else {
    ok("rota antiga/suspeita não existe: " + rota);
  }
});

titulo("Verificando rotas esperadas");

const rotasEsperadas = [
  "src/app/api/mercado-pago/preference/route.ts",
  "src/app/api/mercado-pago/webhook/route.ts",
  "src/app/api/checkout/ingressos/route.ts",
  "src/app/checkout/ingressos/page.tsx",
  "src/app/pagamento/sucesso/page.tsx",
  "src/app/pagamento/pendente/page.tsx",
  "src/app/pagamento/falha/page.tsx",
];

rotasEsperadas.forEach((rota) => {
  if (existe(rota)) {
    ok(rota);
  } else {
    aviso("não encontrado: " + rota);
  }
});

titulo("Verificando next.config existentes");

const configsNext = ["next.config.js", "next.config.ts", "next.config.mjs"];

configsNext.forEach((cfg) => {
  if (existe(cfg)) {
    ok(cfg);

    const conteudo = ler(cfg);

    if (conteudo.includes("proxy")) {
      aviso(cfg + " contém referência a proxy");
    } else {
      ok(cfg + " não contém referência a proxy");
    }
  } else {
    ok("não existe " + cfg);
  }
});

titulo("Resumo");

console.log("Verificação concluída.");
console.log("Se aparecer AVISO, revise apenas se for algo que deveria existir no projeto atual.");
console.log("Se aparecer FALTANDO, provavelmente precisa corrigir ou criar o arquivo/campo indicado.");
