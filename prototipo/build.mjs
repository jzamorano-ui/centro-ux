/* Construye el prototipo: src/ (React + theme Neo MUI) → dist/app.js + dist/app.css + assets.
   Usa las dependencias ya instaladas en el repo de Neo (react, @mui/material, @emotion, @neo-design/*,
   @fontsource/noto-sans y esbuild), así no hay que instalar nada acá.
   Uso:  node build.mjs          (producción, minificado)
         node build.mjs --dev    (desarrollo: avisos de Neo en consola y sourcemap)
   Si el repo de Neo está en otro lugar:  NEO_REPO=/ruta/al/neo node build.mjs */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { rmSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const NEO = process.env.NEO_REPO || path.join(os.homedir(), 'Documents/DS/neo');
const esbuild = createRequire(path.join(NEO, 'package.json'))('esbuild');
const dev = process.argv.includes('--dev');

rmSync(path.join(aqui, 'dist'), { recursive: true, force: true });
await esbuild.build({
  entryPoints: { app: path.join(aqui, 'src/main.jsx') },
  outdir: path.join(aqui, 'dist'),
  bundle: true,
  format: 'iife',
  jsx: 'automatic',
  nodePaths: [path.join(NEO, 'node_modules')],
  loader: { '.woff2': 'file', '.woff': 'file', '.svg': 'dataurl', '.png': 'dataurl' },
  assetNames: 'assets/[name]-[hash]',
  define: { 'process.env.NODE_ENV': JSON.stringify(dev ? 'development' : 'production') },
  minify: !dev,
  sourcemap: dev,
  target: ['chrome110', 'safari16', 'firefox110', 'edge110'],
  legalComments: 'none',
  logLevel: 'info',
});
