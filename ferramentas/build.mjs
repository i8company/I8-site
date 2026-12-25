// Compila src/ para js/site/ e css/site.css. Rode "npm run build" depois de mexer em src/.
import { build } from 'esbuild';
import { rmSync } from 'node:fs';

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
