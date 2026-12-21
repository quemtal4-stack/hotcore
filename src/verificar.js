const fs = require('fs');
const path = require('path');

const schemaPath = path.join(process.cwd(), 'prisma', 'schema.prisma');
const schema = fs.readFileSync(schemaPath, 'utf8');

const modelMatch = schema.match(/model voluntarios\s*\{([\s\S]*?)\n\}/);
if (!modelMatch) {
  console.log('NAO ENCONTRADO: model voluntarios no schema.prisma');
  process.exit(1);
}

const modelBody = modelMatch[1];
const campos = ['data_nascimento', 'disponibilidade', 'habilidades', 'mensagem', 'inscricoes_voluntariado'];

console.log('--- Verificando model voluntarios ---');
campos.forEach((campo) => {
  const regex = new RegExp('^\\s*' + campo + '\\s+', 'm');
  const encontrado = regex.test(modelBody);
  console.log((encontrado ? 'OK: ' : 'FALTANDO: ') + campo);
});

console.log('--- Verificando arquivos proxy ---');
const arquivos = [
  'proxy.ts', 'proxy.js',
  'src/proxy.ts', 'src/proxy.js',
  'app/proxy.ts', 'app/proxy.js',
  'pages/api/proxy.ts', 'pages/api/proxy.js'
];
arquivos.forEach((arq) => {
  const existe = fs.existsSync(path.join(process.cwd(), arq));
  console.log((existe ? 'ENCONTRADO: ' : 'NAO EXISTE: ') + arq);
});

console.log('--- Verificando next.config ---');
const configs = ['next.config.js', 'next.config.ts', 'next.config.mjs'];
configs.forEach((cfg) => {
  const p = path.join(process.cwd(), cfg);
  if (fs.existsSync(p)) {
    console.log('EXISTE: ' + cfg);
    const conteudo = fs.readFileSync(p, 'utf8');
    console.log(conteudo.includes('proxy') ? '  Contem proxy' : '  Nao contem proxy');
  } else {
    console.log('NAO EXISTE: ' + cfg);
  }
});
