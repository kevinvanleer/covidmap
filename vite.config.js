import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const api = 'http://localhost:3003';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { '/api': api, '/resources': api },
  },
});
