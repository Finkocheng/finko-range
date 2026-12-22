import { build } from 'esbuild';
await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  outfile: 'game.bundle.js',
  minify: true,
  logLevel: 'info',
});
