import { createServer } from 'node:http';

function sendText(res, statusCode, text) {
  res.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8'
  });

  res.end(text);
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json'
  });

  res.end(JSON.stringify(data));
}



const server = createServer((req, res) => {
  console.log(req.method, req.url);

  if (req.method != 'GET') {
    res.writeHead(405, {'allow': 'GET'});

    res.end ('Methode non autorisée');
    return;

  }

  const url = new URL(req.url, `http://${req.headers.host ?? 'localhost'}`);

  if (url.pathname === '/') {
    sendText(res, 200, 'Hello, World!');

  } else if (url.pathname === '/health') {
    sendJson(res, 200, { status: 'ok' });

  } else {
    sendText(res, 404, 'Page introuvable');
  }
});

const port = process.env.PORT ? Number(process.env.PORT) : 3000;


if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error(`Port invalide : ${process.env.PORT}`);
  process.exit(1);
}

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Le port ${port} est déjà utilisé.`);
  } else {
    console.error(err);
  }
});

// Démarrage du serveur
server.listen(port, () => {
  console.log(`Serveur démarré : http://localhost:${port}`);
});


