import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/student-portal-assignment2/" : "/",
  plugins: [react()],
});
