/**
 * Gera os arquivos minificados usados pelo site.
 *
 * Uso (na raiz do projeto):
 *   node tools/build.mjs
 *
 * Requer Node e acesso ao npx (baixa o esbuild na primeira execução).
 * Sempre que editar assets/css/styles.css ou assets/js/*.js, rode este comando
 * e suba o número de versão (?v=N) nos arquivos HTML.
 */
import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';

const tasks = [
  ['assets/css/styles.css', 'assets/css/styles.min.css'],
  ['assets/js/main.js', 'assets/js/main.min.js'],
  ['assets/js/pix.js', 'assets/js/pix.min.js'],
  ['assets/js/vendor/qrcode.js', 'assets/js/vendor/qrcode.min.js']
];

const NPX = 'npx';

for (const [input, output] of tasks) {
  const cmd = `${NPX} --yes esbuild@0.24.0 "${input}" --minify --log-level=error --outfile="${output}"`;
  try {
    execFileSync(cmd, { shell: true, stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (err) {
    console.error(`Falha ao minificar ${input}`);
    console.error(err.stdout?.toString() || err.message);
    process.exit(1);
  }
  const kb = (statSync(output).size / 1024).toFixed(1);
  console.log(`${output} — ${kb} KB`);
}

console.log('\nPronto. Suba o ?v=N nos HTML para invalidar o cache.');
