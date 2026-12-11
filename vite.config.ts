import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';
import {defineConfig} from 'vite';

const MIME_TYPES: Record<string, string> = {
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.wasm': 'application/wasm',
  '.json': 'application/json; charset=utf-8',
  '.zip': 'application/zip',
  '.map': 'application/json; charset=utf-8',
};

function serveAndBundleWasmRuntimes(): Plugin {
  const pyodideDir = path.resolve(__dirname, 'node_modules/pyodide');
  const sqlDir = path.resolve(__dirname, 'node_modules/sql.js/dist');

  const serveFromDir = (baseDir: string, prefix: string) => {
    return (req: { url?: string }, res: { statusCode: number; setHeader: (k: string, v: string) => void; end: (b?: Buffer | string) => void }, next: () => void) => {
      if (!req.url || !req.url.startsWith(prefix)) {
        next();
        return;
      }
      const cleanRel = decodeURIComponent(req.url.slice(prefix.length).split('?')[0]).replace(/^\/+/, '');
      if (!cleanRel || cleanRel.includes('\0')) {
        res.statusCode = 400;
        res.end('Bad request');
        return;
      }
      const target = path.resolve(baseDir, cleanRel);
      if (!target.startsWith(baseDir + path.sep)) {
        res.statusCode = 403;
        res.end('Forbidden');
        return;
      }
      if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
        res.statusCode = 404;
        res.end('Not found');
        return;
      }
      const ext = path.extname(target).toLowerCase();
      res.setHeader('Content-Type', MIME_TYPES[ext] ?? 'application/octet-stream');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.end(fs.readFileSync(target));
    };
  };

  return {
    name: 'serve-and-bundle-wasm-runtimes',
    configureServer(server) {
      server.middlewares.use(serveFromDir(pyodideDir, '/runtimes/pyodide/'));
      server.middlewares.use(serveFromDir(sqlDir, '/runtimes/sql/'));
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveFromDir(pyodideDir, '/runtimes/pyodide/'));
      server.middlewares.use(serveFromDir(sqlDir, '/runtimes/sql/'));
    },
    closeBundle(error?: Error) {
      if (error) return;
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) return;

      const pyDist = path.join(distDir, 'runtimes/pyodide');
      if (fs.existsSync(pyodideDir)) {
        fs.mkdirSync(pyDist, { recursive: true });
        for (const file of [
          'pyodide.js',
          'pyodide.mjs',
          'pyodide.asm.mjs',
          'pyodide.asm.wasm',
          'pyodide-lock.json',
          'python_stdlib.zip',
        ]) {
          const src = path.join(pyodideDir, file);
          if (fs.existsSync(src)) {
            fs.copyFileSync(src, path.join(pyDist, file));
          }
        }
      }

      const sqlDist = path.join(distDir, 'runtimes/sql');
      if (fs.existsSync(sqlDir)) {
        fs.mkdirSync(sqlDist, { recursive: true });
        for (const file of ['sql-wasm.wasm', 'sql-wasm-browser.wasm', 'sql-wasm-browser.js']) {
          const src = path.join(sqlDir, file);
          if (fs.existsSync(src)) {
            fs.copyFileSync(src, path.join(sqlDist, file));
          }
        }
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      serveAndBundleWasmRuntimes(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    optimizeDeps: {
      exclude: ['pyodide'],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
