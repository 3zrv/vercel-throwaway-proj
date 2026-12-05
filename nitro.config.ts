import { defineConfig } from "nitro";

const upstream = process.env.SANDBOX_UPSTREAM || "https://vercel-throwaway-proj.vercel.app";

export default defineConfig({
  serverDir: ".",
  compatibilityDate: "2026-11-01",
  routeRules: {
    "/blog/**": { isr: 60 },
    "/strip/**": { redirect: "/**" },
    "/backend/**": { proxy: { to: `${upstream}/api/echo/**`, xfwd: true } },
  },
  vercel: {
    queues: { triggers: [{ topic: "audit" }] },
  },
});
