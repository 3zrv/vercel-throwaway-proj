import { defineHandler } from "nitro/h3";

// Common SSR pattern: call the app's own API, resolved against the request URL,
// forwarding the visitor's cookies.
export default defineHandler(async (event) => {
  const target = new URL("/api/echo/session", event.url);
  let upstream: unknown;
  try {
    const res = await fetch(target, {
      headers: { cookie: event.req.headers.get("cookie") || "" },
      signal: AbortSignal.timeout(5000),
    });
    upstream = await res.json();
  } catch (error: any) {
    upstream = { fetchError: String(error?.cause?.code || error?.message || error) };
  }
  return { route: "dashboard", fetched: target.href, upstream };
});
