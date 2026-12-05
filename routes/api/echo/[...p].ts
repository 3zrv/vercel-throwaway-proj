import { defineHandler } from "nitro/h3";

// Stand-in for a backend API: reports what it received.
export default defineHandler((event) => ({
  route: "api/echo",
  path: event.url.pathname,
  host: event.url.host,
  xForwardedHost: event.req.headers.get("x-forwarded-host"),
  cookie: event.req.headers.get("cookie"),
}));
