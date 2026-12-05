// Barra cor solta fora do design system: nenhum hex, rgb() ou hsl() no código do CRM.
// As cores vêm só dos tokens semânticos (var(--cor-*)) definidos em src/ds/.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SRC = join(ROOT, 'src');
const IGNORAR = join(SRC, 'ds');
const PADRAO = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/;

function arquivos(dir) {
  return readdirSync(dir).flatMap((nome) => {
    const caminho = join(dir, nome);
    if (caminho === IGNORAR) return [];
    if (statSync(caminho).isDirectory()) return arquivos(caminho);
    return /\.(css|tsx?)$/.test(nome) ? [caminho] : [];
  });
}

const problemas = [];
for (const arquivo of arquivos(SRC)) {
  readFileSync(arquivo, 'utf8')
    .split('\n')
    .forEach((linha, i) => {
      if (PADRAO.test(linha)) problemas.push(`${relative(ROOT, arquivo).split(sep).join('/')}:${i + 1}: ${linha.trim()}`);
    });
}

if (problemas.length > 0) {
  console.error('Cor fora do design system (use um token var(--cor-*)):');
  for (const p of problemas) console.error(`  ${p}`);
  process.exit(1);
}
console.log('Cores: só tokens do design system.');
