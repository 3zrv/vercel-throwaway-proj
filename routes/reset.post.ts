import { defineHandler } from "nitro/h3";

// Common pattern: build an absolute link from the request URL (a real app would email it).
export default defineHandler(async (event) => {
  const body = (await event.req.json().catch(() => ({}))) as { email?: string };
  const link = new URL("/reset/confirm?token=demo-token", event.url).href;
  console.log("[sandbox] reset link", body.email, link);
  return { route: "reset", sentTo: body.email, link };
});
