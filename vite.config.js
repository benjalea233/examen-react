import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// base "./" para que las rutas sean relativas
export default defineConfig({
  plugins: [react()],
  base: "./",
});