import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // API requests go through the dev server so the login cookie stays on one origin
    proxy: { '/api': 'http://localhost:5000' },
  },
});
