import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// base './' + single-file build: dist/index.html works when double-clicked
// (file://) as well as on any web host or sub-folder.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
});
