import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths, so the site works under /discord-server-setup/ on GitHub Pages and anywhere else.
  base: './',
  plugins: [react()],
  // The blueprints live next to the docs, outside the site folder.
  server: { fs: { allow: ['..'] } },
});
