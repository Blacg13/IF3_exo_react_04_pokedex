import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Chemins relatifs : le site fonctionne aussi sous
  // https://blacg13.github.io/if3_exo_react_04_pokedex/ (GitHub Pages).
  base: './',
});
