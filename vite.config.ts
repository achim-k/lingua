import { readdirSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";

/**
 * Emits sw.js at build time. It precaches every built file (including each lesson chunk) and serves
 * them from the cache, so the app works offline; only the page itself is fetched network-first.
 * Its cache name changes with every build, so installed apps pick up new versions.
 */
function serviceWorker(): Plugin {
  return {
    name: "lingua-service-worker",
    apply: "build",
    generateBundle(_options, bundle) {
      const publicFiles = (dir: string, prefix = ""): string[] =>
        readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
          e.isDirectory() ? publicFiles(join(dir, e.name), `${prefix}${e.name}/`) : [`${prefix}${e.name}`],
        );
      const files = ["./", ...Object.keys(bundle), ...publicFiles("public")].filter(
        (f) => f !== "sw.js" && !f.endsWith(".map"),
      );
      const version = `lingua-${new Date().toISOString().replace(/\D/g, "").slice(0, 14)}`;
      this.emitFile({
        type: "asset",
        fileName: "sw.js",
        source: `// Generated at build time. Do not edit.
const VERSION = ${JSON.stringify(version)};
const FILES = ${JSON.stringify(files)};
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    // The page itself: network first, so a deploy never serves an old page whose files are gone.
    // Offline, fall back to the cached copy.
    if (e.request.mode === "navigate") {
      try {
        const res = await fetch(e.request);
        if (res.ok) cache.put("./", res.clone());
        return res;
      } catch {
        return (await cache.match("./")) ?? Response.error();
      }
    }
    const hit = await cache.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(e.request);
      if (res.ok) cache.put(e.request, res.clone());
      return res;
    } catch {
      if (e.request.mode === "navigate") return (await cache.match("./")) ?? Response.error();
      return Response.error();
    }
  })());
});
`,
      });
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [serviceWorker()],
  build: { target: "es2022", sourcemap: true },
  server: { port: 5173 },
});
