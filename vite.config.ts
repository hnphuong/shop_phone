import { defineConfig } from 'vite';
const DEFAULT_PORT = Number(8089);
export default defineConfig({
    server: {
        port: DEFAULT_PORT,    
        strictPort: true,
        proxy: {
            '/api': {
                target: 'http://localhost:8088',
                changeOrigin: true,
                secure: false,
            },
        },
    },
});
