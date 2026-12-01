import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const rawBase = process.env.VITE_BASE;

export default defineConfig({
  base: !rawBase || rawBase === 'undefined' || rawBase === 'null' ? '/' : rawBase,
  plugins: [react()],
});
