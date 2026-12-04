import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { climoSchema } from "./src/data/schemaOrg.js";

function injectSchemaOrg() {
  const jsonLd = JSON.stringify(climoSchema).replace(/</g, "\\u003c");
  return {
    name: "inject-schema-org",
    transformIndexHtml(html) {
      return html.replace(
        "<!-- SCHEMA_ORG_JSON_LD -->",
        `<script type="application/ld+json">${jsonLd}</script>`,
      );
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), injectSchemaOrg()],
  resolve: {
    dedupe: ["react", "react-dom"],
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react-router-dom",
      "lucide-react",
    ],
  },
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: true,
  },
});
