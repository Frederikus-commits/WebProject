const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const ROOT = __dirname;

const mimeTypes = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".webp": "image/webp"
};

// Alle verbundenen Browser
const clients = new Set();

// Automatisches Neuladen
const reloadScript = `
<script>
    const events = new EventSource("/live-reload");

    events.onmessage = () => {
        location.reload();
    };
</script>
`;

// Webserver
const server = http.createServer((req, res) => {

    const urlPath = new URL(req.url, "http://localhost").pathname;

    // Verbindung für Live-Reload
    if (urlPath === "/live-reload") {

        res.writeHead(200, {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            "Connection": "keep-alive"
        });

        res.write(": connected\n\n");

        clients.add(res);

        req.on("close", () => {
            clients.delete(res);
        });

        return;
    }

    // URL in Dateipfad umwandeln
    let decodedPath;

    try {
        decodedPath = decodeURIComponent(urlPath);
    } catch {
        res.writeHead(400);
        res.end("Ungueltige URL");
        return;
    }

    let filePath = path.resolve(ROOT, "." + decodedPath);

    // Zugriff auf Dateien außerhalb des Projekts verhindern
    const relativePath = path.relative(ROOT, filePath);

    if (
        relativePath.startsWith("..") ||
        path.isAbsolute(relativePath)
    ) {
        res.writeHead(403);
        res.end("Zugriff verweigert");
        return;
    }

    // Versteckte Dateien und Serverdatei schützen
    const parts = relativePath.split(path.sep);

    if (
        parts.some(part => part.startsWith(".")) ||
        relativePath === "server.js" ||
        relativePath === "package.json" ||
        relativePath === "package-lock.json" ||
        parts.includes("node_modules")
    ) {
        res.writeHead(403);
        res.end("Zugriff verweigert");
        return;
    }

    // Ordner automatisch auf index.html weiterleiten
    if (
        urlPath === "/" ||
        !path.extname(filePath)
    ) {
        filePath = path.join(filePath, "index.html");
    }

    // Datei laden
    fs.readFile(filePath, (err, content) => {

        if (err) {
            res.writeHead(404, {
                "Content-Type": "text/plain; charset=utf-8"
            });

            res.end("404 - Seite nicht gefunden");
            return;
        }

        const ext = path.extname(filePath).toLowerCase();

        const contentType =
            mimeTypes[ext] || "application/octet-stream";

        // HTML mit Live-Reload ausliefern
        if (ext === ".html") {

            let html = content.toString("utf8");

            if (html.includes("</body>")) {
                html = html.replace(
                    "</body>",
                    reloadScript + "</body>"
                );
            } else {
                html += reloadScript;
            }

            res.writeHead(200, {
                "Content-Type": "text/html; charset=utf-8"
            });

            res.end(html);
            return;
        }

        // CSS, JavaScript, Bilder usw.
        res.writeHead(200, {
            "Content-Type": contentType
        });

        res.end(content);
    });
});

// Dateien überwachen
fs.watch(ROOT, { recursive: true }, (event, filename) => {

    if (!filename) return;

    // Nur relevante Dateien überwachen
    if (!/\.(html|css|js)$/.test(filename)) return;

    console.log("Datei geändert:", filename);

    // Alle Browser aktualisieren
    for (const client of clients) {
        client.write("data: reload\n\n");
    }
});

// Server starten
server.listen(PORT, "127.0.0.1", () => {

    console.log("");
    console.log("==================================");
    console.log("   HUETTENGYM DEV SERVER");
    console.log("==================================");
    console.log("");
    console.log(`   http://localhost:${PORT}`);
    console.log("");
    console.log("   Live-Reload aktiviert!");
    console.log("");
    console.log("   Beenden mit STRG + C");
    console.log("");
});