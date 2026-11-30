import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Link previews need a full address for the image. Vercel and Netlify provide it
// automatically; on any other host build with SITE_URL=https://your-domain.
const host =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  process.env.URL ||
  '';

const siteUrl = {
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', host.replace(/\/$/, '')),
};

// base './' + single-file build: dist/index.html works when double-clicked
// (file://) as well as on any web host or sub-folder.
export default defineConfig({
  base: './',
  plugins: [siteUrl, react(), viteSingleFile()],
});
