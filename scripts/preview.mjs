import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const directory = fileURLToPath(new URL("../dist/", import.meta.url));
const port = Number(process.argv[2] ?? 4173);
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
  ".ttf": "font/ttf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

try {
  await stat(join(directory, "index.html"));
} catch {
  console.error("Run npm run build before starting the preview.");
  process.exit(1);
}

const server = createServer(async (request, response) => {
  if (!["GET", "HEAD"].includes(request.method)) {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let url;
  let file;
  try {
    url = new URL(request.url, "http://127.0.0.1");
    file = resolve(directory, `.${decodeURIComponent(url.pathname)}`);
    const fromRoot = relative(directory, file);
    if (fromRoot === ".." || fromRoot.startsWith(`..${sep}`) || isAbsolute(fromRoot)) {
      response.writeHead(404).end();
      return;
    }
  } catch {
    response.writeHead(400).end();
    return;
  }

  let status = 200;
  let details;
  try {
    details = await stat(file);
    if (details.isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        response.writeHead(308, { Location: `${url.pathname}/${url.search}` }).end();
        return;
      }
      file = join(file, "index.html");
      details = await stat(file);
    }
    if (!details.isFile()) throw new Error("Expected a regular file.");
  } catch {
    status = 404;
    file = join(directory, "404.html");
    try {
      details = await stat(file);
    } catch {
      response.writeHead(404).end("Page not found");
      return;
    }
  }

  response.writeHead(status, {
    "Content-Type": types[extname(file)] ?? "application/octet-stream",
    "Content-Length": details.size,
    "Cache-Control": "no-store",
  });
  if (request.method === "HEAD") response.end();
  else createReadStream(file).on("error", () => response.destroy()).pipe(response);
});

server.on("error", error => {
  console.error(error.message);
  process.exitCode = 1;
});
server.listen(port, "127.0.0.1", () => {
  console.log(`Local: http://127.0.0.1:${server.address().port}/`);
});
