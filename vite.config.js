import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  base: "/Habtech__Blog/",
  server: {
    port: 3000,
    open: true,
    headers: {
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "SAMEORIGIN",
      "X-XSS-Protection": "1; mode=block",
    },
  },
  build: {
    // Production optimizations
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    sourcemap: false, // Disable sourcemaps in production for security
    rollupOptions: {
      output: {
        manualChunks: {
          // Split vendor code into separate chunks
          vendor: ["react", "react-dom", "react-markdown"],
        },
      },
    },
    reportCompressedSize: false, // Disable size reporting for faster builds
    cssCodeSplit: true, // Split CSS into separate files
  },
  optimizeDeps: {
    include: ["react", "react-dom", "react-markdown"],
  },
});
