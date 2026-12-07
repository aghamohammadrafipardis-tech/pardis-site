// پیش‌نمایش محلی بدون نیاز به باندلر
// اجرا: bun dev-server.js
const ROOT = import.meta.dir;
const PORT = Number(process.argv[2] || 4321);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

Bun.serve({
  hostname: "127.0.0.1",
  port: PORT,
  async fetch(request) {
    const url = new URL(request.url);
    let pathname = decodeURIComponent(url.pathname);

    if (pathname.includes("..")) {
      return new Response("Not found", { status: 404 });
    }
    if (pathname.endsWith("/")) pathname += "index.html";

    const file = Bun.file(ROOT + pathname);
    if (!(await file.exists())) {
      return new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
    }

    const dot = pathname.lastIndexOf(".");
    const ext = dot >= 0 ? pathname.slice(dot).toLowerCase() : "";
    return new Response(file, {
      headers: { "content-type": TYPES[ext] || "application/octet-stream" },
    });
  },
});

console.log(`preview: http://127.0.0.1:${PORT}`);
