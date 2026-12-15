import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Content Security Policy: the site may load files only from its own address.
// Added only to the production build, because the dev server needs inline scripts.
const csp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "font-src 'self'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

const addCsp = {
  name: 'add-csp',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: csp },
      injectTo: 'head-prepend',
    },
  ],
};

export default defineConfig({
  // GitHub Pages serves this repository from /Portfolio/
  base: '/Portfolio/',
  // The page policy allows fonts only from its own address, so small files must not become data: URLs.
  build: { assetsInlineLimit: 0 },
  plugins: [react(), addCsp],
});
