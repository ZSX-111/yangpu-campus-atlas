/* =========================================================
   一园洋浦 · zero-dependency local preview server
   Serves the static site on localhost / LAN with gzip and safe paths.
   ========================================================= */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import os from "node:os";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || "0.0.0.0";
const HEALTH_BODY = "yangpu-ok";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
};

const COMPRESSIBLE = new Set([".html", ".css", ".js", ".mjs", ".json", ".svg", ".txt", ".webmanifest"]);
const PRIVATE_FILES = new Set(["package.json", "package-lock.json"]);
const PRIVATE_DIRS = new Set(["node_modules", "scripts", ".git", ".npm-cache", ".tools"]);
const compressCache = new Map();

function send(res, status, body, headers = {}) {
  res.writeHead(status, {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    ...headers,
  });
  res.end(body);
}

function isPrivatePath(relative) {
  const parts = relative.split(/[\\/]+/).filter(Boolean);
  if (!parts.length) return false;
  if (PRIVATE_FILES.has(parts[parts.length - 1])) return true;
  return parts.some((part) => part.startsWith(".") || PRIVATE_DIRS.has(part));
}

function getGzip(filePath, mtimeMs, size, data) {
  const key = `${filePath}|${mtimeMs}|${size}`;
  const cached = compressCache.get(key);
  if (cached) return cached;
  const compressed = zlib.gzipSync(data, { level: 6 });
  if (compressCache.size > 80) compressCache.clear();
  compressCache.set(key, compressed);
  return compressed;
}

const server = http.createServer((req, res) => {
  let url;
  let pathname;
  try {
    url = new URL(req.url, `http://${HOST}:${PORT}`);
    pathname = decodeURIComponent(url.pathname);
  } catch {
    send(res, 400, "Bad request", { "Content-Type": "text/plain; charset=utf-8" });
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    send(res, 405, "Method not allowed", {
      "Content-Type": "text/plain; charset=utf-8",
      Allow: "GET, HEAD",
    });
    return;
  }

  if (pathname === "/health") {
    send(res, 200, HEALTH_BODY, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*",
    });
    return;
  }

  const relative = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  if (isPrivatePath(relative)) {
    send(res, 404, "Not found", { "Content-Type": "text/plain; charset=utf-8" });
    return;
  }

  let filePath = path.resolve(ROOT, relative);
  if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) {
    send(res, 403, "Forbidden", { "Content-Type": "text/plain; charset=utf-8" });
    return;
  }

  fs.stat(filePath, (statError, stats) => {
    if (statError) {
      send(res, 404, "Not found", { "Content-Type": "text/plain; charset=utf-8" });
      return;
    }
    if (stats.isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }

    fs.readFile(filePath, (readError, data) => {
      if (readError) {
        send(res, 404, "Not found", { "Content-Type": "text/plain; charset=utf-8" });
        return;
      }
      let stat;
      try {
        stat = fs.statSync(filePath);
      } catch {
        stat = stats;
      }
      if (!stat.isFile()) {
        send(res, 404, "Not found", { "Content-Type": "text/plain; charset=utf-8" });
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const headers = {
        "Content-Type": MIME[ext] || "application/octet-stream",
        "Cache-Control": "no-cache",
        "Last-Modified": stat.mtime.toUTCString(),
      };

      let body = data;
      if (
        COMPRESSIBLE.has(ext) &&
        data.length > 1024 &&
        /\bgzip\b/.test(req.headers["accept-encoding"] || "")
      ) {
        body = getGzip(filePath, stat.mtimeMs, stat.size, data);
        headers["Content-Encoding"] = "gzip";
        headers.Vary = "Accept-Encoding";
      }
      headers["Content-Length"] = body.length;
      res.writeHead(200, { ...headers, "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin" });
      res.end(req.method === "HEAD" ? undefined : body);
    });
  });
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`端口 ${PORT} 已被占用。`);
    console.error("请关闭占用端口的程序，或换一个端口：PORT=4180 node server.js");
    console.error("也可以直接双击 index.html：自包含构建不依赖本地服务器或网络。");
    process.exit(0);
  }
  throw error;
});

server.listen(PORT, HOST, () => {
  console.log("");
  console.log("  一园洋浦 · 昆明学院校园交互志");
  console.log(`  本机访问: http://127.0.0.1:${PORT}/`);
  if (HOST === "0.0.0.0" || HOST === "::") {
    const addresses = [];
    for (const entries of Object.values(os.networkInterfaces())) {
      for (const item of entries || []) {
        if (item.family === "IPv4" && !item.internal) addresses.push(item.address);
      }
    }
    for (const address of [...new Set(addresses)]) {
      console.log(`  局域网访问: http://${address}:${PORT}/`);
    }
  }
  console.log("  离线备用: 直接双击 index.html（自包含脚本，无需服务器）");
  console.log("  按 Ctrl+C 停止。");
  console.log("");
});

function shutdown() {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 800).unref();
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
