// server.mjs
// Servidor HTTP mínimo sin dependencias.
// Uso: node server.mjs   (o PORT=8080 HOST=0.0.0.0 node server.mjs)
import { createServer } from 'node:http';

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data) + '\n');
}

const routes = {
  'GET /': (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Hello World!\n');
  },
  'GET /health': (req, res) => sendJson(res, 200, { status: 'ok', uptime: process.uptime() }),
  'GET /time': (req, res) => sendJson(res, 200, { now: new Date().toISOString() }),
  'GET /hello': (req, res, url) => {
    const name = url.searchParams.get('name') || 'mundo';
    sendJson(res, 200, { message: `Hola, ${name}!` });
  },
};

const server = createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const handler = routes[`${req.method} ${url.pathname}`];
  if (!handler) return sendJson(res, 404, { error: 'Not Found', path: url.pathname });
  try {
    handler(req, res, url);
  } catch (err) {
    console.error(err);
    sendJson(res, 500, { error: 'Internal Server Error' });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Listening on http://${HOST}:${PORT}`);
});

// Cierre limpio con Ctrl+C o señal del sistema
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
