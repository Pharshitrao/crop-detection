import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/crop-detection/',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
