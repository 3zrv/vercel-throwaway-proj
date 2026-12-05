import { defineHandler } from "nitro/h3";

export default defineHandler((event) => ({
  route: "admin/secret",
  method: event.req.method,
  href: event.url.href,
  routeMatches: event.req.headers.get("x-now-route-matches"),
  renderedAt: Date.now(),
}));
