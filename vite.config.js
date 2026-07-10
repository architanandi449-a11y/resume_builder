import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite configuration — plain React (no extra plugins needed for this project)
export default defineConfig({
  plugins: [react()],
});
