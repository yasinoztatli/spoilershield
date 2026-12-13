import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // forward api requests to the express server
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});
