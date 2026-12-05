import { defineConfig } from "nitro";

export default defineConfig({
  serverDir: ".",
  compatibilityDate: "2026-11-01",
  routeRules: {
    "/blog/**": { isr: 60 },
    "/strip/**": { redirect: "/**" },
  },
  vercel: {
    queues: { triggers: [{ topic: "audit" }] },
  },
});
