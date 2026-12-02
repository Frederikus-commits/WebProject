const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const ROOT = __dirname;

const mimeTypes = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".svg": "image/svg+xml"
};

const server = http.createServer((req, res) => {

    let filePath = path.join(
        ROOT,
        decodeURIComponent(req.url.split("?")[0])
    );

    if (req.url === "/") {
        filePath = path.join(ROOT, "index.html");
    }

    // Verhindert Zugriffe außerhalb des Projektordners
    const relativePath = path.relative(ROOT, filePath);

    if (
        relativePath.startsWith("..") ||
        path.isAbsolute(relativePath) ||
        path.basename(filePath) === "server.js"
    ) {
        res.writeHead(403);
        res.end("Zugriff verweigert");
        return;
    }

    fs.readFile(filePath, (err, content) => {

        if (err) {
            res.writeHead(404);
            res.end("Datei nicht gefunden");
            return;
        }

        const ext = path.extname(filePath);
        const contentType = mimeTypes[ext] || "application/octet-stream";

        if (ext === ".html") {
            let html = content.toString();

            html += `
                <script>
                    const events = new EventSource("/live-reload");

                    events.onmessage = () => {
                        location.reload();
                    };
                </script>
            `;

            res.writeHead(200, {
                "Content-Type": "text/html; charset=utf-8"
            });

            res.end(html);
            return;
        }

        res.writeHead(200, {
            "Content-Type": contentType
        });

        res.end(content);
    });
});

const clients = [];

const originalEmit = server.emit;

server.emit = function(event, req, res) {

    if (event === "request" && req.url === "/live-reload") {

        res.writeHead(200, {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            "Connection": "keep-alive"
        });

        clients.push(res);

        req.on("close", () => {
            const index = clients.indexOf(res);
            if (index !== -1) clients.splice(index, 1);
        });

        return true;
    }

    return originalEmit.apply(this, arguments);
};

fs.watch(ROOT, { recursive: true }, (event, filename) => {

    if (!filename) return;

    if (/\.(html|css|js)$/.test(filename)) {

        console.log("Datei geändert:", filename);

        clients.forEach(client => {
            client.write("data: reload\n\n");
        });
    }
});

server.listen(PORT, "127.0.0.1", () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});