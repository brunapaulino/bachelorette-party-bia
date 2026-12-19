import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' garante funcionamento tanto na Vercel/Netlify quanto em subpastas do GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react()],
});
