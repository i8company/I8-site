// Compila src/ para js/site/ e css/site.css. Rode "npm run build" depois de mexer em src/.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

const comum = { bundle: true, minify: true, target: ['es2022', 'safari16'], logLevel: 'warning', alias: { '@': './src' } };

rmSync('js/site', { recursive: true, force: true });
const [js] = await Promise.all([
  build({
    ...comum,
    entryPoints: { site: 'src/site.jsx' },
    outdir: 'js/site',
    format: 'esm',
    splitting: true,
    jsx: 'automatic',
    chunkNames: '[name]-[hash]',
    loader: { '.css': 'empty' },
    define: { 'process.env.NODE_ENV': '"production"' },
    metafile: true
  }),
  build({ ...comum, entryPoints: ['src/site.css'], outfile: 'css/site.css', external: ['*.png', '*.webp'] })
]);
for (const [nome, { bytes }] of Object.entries(js.metafile.outputs)) if (bytes > 20000) console.log(nome, Math.round(bytes / 1024) + ' KB');

// Versão no endereço de cada CSS e JS: quando o arquivo muda, o navegador não reaproveita a cópia antiga.
const paginas = ['index.html', ...readdirSync('.', { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== 'node_modules' && existsSync(`${d.name}/index.html`)).map((d) => `${d.name}/index.html`)];
for (const pagina of paginas) {
  const html = readFileSync(pagina, 'utf8');
  const novo = html.replace(/((?:href|src)="(?:\.\.\/)?)((?:css|js)\/[^"?]+\.(?:css|js))(?:\?v=\w+)?"/g, (_, antes, arquivo) => {
    const versao = createHash('sha256').update(readFileSync(arquivo, 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 8);
    return `${antes}${arquivo}?v=${versao}"`;
  });
  if (novo !== html) writeFileSync(pagina, novo);
}