import http from "node:http";

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("NOVA - CI Pipeline Project");
});

server.listen(PORT);