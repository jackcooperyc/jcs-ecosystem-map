import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const tunnelHost = process.env.VITE_TUNNEL_HOST;

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react") || id.includes("node_modules/react-dom")) {
            return "vendor-ui";
          }
          if (id.includes("node_modules/mermaid")) {
            return "vendor-mermaid";
          }
        },
      },
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5174,
    strictPort: true,
    ...(tunnelHost ? { allowedHosts: [tunnelHost] } : {}),
  },
});
