import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { imagetools } from 'vite-imagetools';
import { readFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';

// Public site URL for canonical, Open Graph and JSON-LD tags in index.html.
// Override with VITE_SITE_URL when the site moves to its own domain.
process.env.VITE_SITE_URL ??= 'https://fouad-barkaoui.vercel.app';

// The opening quote is static HTML; it draws the same signature as the footer.
const signature = JSON.parse(readFileSync(new URL('./src/assets/brand/signature.json', import.meta.url), 'utf8')) as {
  viewBox: string;
  box: [number, number];
  nib: number;
  ink: string[];
  pen: { d: string; at: number; dur: number; ease: string; start: number }[];
};
const signatureSvg = [
  `<svg class="signature" viewBox="${signature.viewBox}"><mask id="sign-quote" maskUnits="userSpaceOnUse" x="0" y="0" width="${signature.box[0]}" height="${signature.box[1]}" stroke-width="${signature.nib}">`,
  ...signature.pen.map((s) => `<path pathLength="1" d="${s.d}" style="--at:${s.at}s;--dur:${s.dur}s;--pen:${s.ease};--start:${s.start}" />`),
  '</mask><g mask="url(#sign-quote)">',
  ...signature.ink.map((d) => `<path d="${d}" />`),
  '</g></svg>',
].join('');

export default defineConfig({
  plugins: [react(), tailwindcss(), imagetools(), { name: 'quote-signature', transformIndexHtml: (html: string) => html.replace('<!--signature-->', signatureSvg) }],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    assetsInlineLimit: 0,
  },
});
