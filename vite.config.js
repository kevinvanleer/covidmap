import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const api = {
  target: process.env.API_URL ?? 'https://covid19.kevinvanleer.com',
  changeOrigin: true,
};

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { '/api': api, '/resources': api },
  },
});
