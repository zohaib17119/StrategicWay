import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import viteCompression from "vite-plugin-compression";
import path from 'path';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import VersionPlugin from "./src/plugins/version-plugin";

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    VersionPlugin(),
    viteCompression({ algorithm: "brotliCompress", ext: ".br", threshold: 1024 }),
    viteCompression({
      algorithm: 'gzip',
      ext: ".gz",
      threshold: 1024,
    }),
    viteStaticCopy({
      targets: [
        {
          src: 'staticwebapp.config.json',
          dest: '.'  // copies to dist/staticwebapp.config.json
        }
      ]
    })
  ],
  optimizeDeps: {
    include: ["html2pdf.js", "jspdf", "html2canvas"],
  },
  build: {
    target: "esnext",
    outDir: "dist",
    sourcemap: false,
    minify: "esbuild",
    cssCodeSplit: true,
    chunkSizeWarningLimit: 700,
    assetsInlineLimit: 0,
    commonjsOptions: {
      include: [/node_modules/],
    },

    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("@mui")) return "mui";
          if (id.includes("pdfjs-dist")) return "pdf";
          if (id.includes("survey-")) return "survey";
          if (id.includes("@fullcalendar")) return "calendar";
          if (id.includes("lodash")) return "lodash";
          if (id.includes("firebase")) return "firebase";
          if (id.includes("socket.io-client")) return "realtime";
          if (
            id.includes("xlsx") ||
            id.includes("papaparse") ||
            id.includes("jspdf") ||
            id.includes("html2pdf") ||
            id.includes("html2canvas") ||
            id.includes("jszip")
          ) {
            return "exporting";
          }
          return "vendor";
        },
      },
    },
  },
  resolve: {
    alias: {
      src: path.resolve(__dirname, "src"),
    },
    dedupe: ["react", "react-dom"]
  },
  define: {
    global: "window",
  }
});