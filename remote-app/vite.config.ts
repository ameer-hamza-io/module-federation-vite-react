import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "remote_app",
      filename: "remoteEntry.js",
      exposes: {
        "./Button": "./src/Button.tsx",
      },
      dts: {
        tsConfigPath: "./tsconfig.app.json",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  build: {
    target: "esnext",
    rollupOptions: {
      output: {
        format: "esm",
      },
    },
  },
  server: {
    port: 5001,
  },
  preview: {
    port: 5001, // ✅ Add this — preview must match expected port
  },
});
