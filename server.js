// server.js - Servidor HTTP e API REST do GestFast ERP
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const db = require('./db');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8'
};

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=UTF-8',
    'Access-Control-Allow-Origin': '*'
  });
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); } catch (err) { reject(err); }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  try {
    if (pathname === '/api/dashboard' && method === 'GET') {
      return sendJson(res, 200, { success: true, data: db.getDashboardData() });
    }
    if (pathname === '/api/alerts' && method === 'GET') {
      return sendJson(res, 200, { success: true, alerts: db.getAlertasCriticos() });
    }
    if (pathname === '/api/products' && method === 'GET') {
      return sendJson(res, 200, { success: true, products: db.searchProducts(parsedUrl.query.q) });
    }
    if (pathname === '/api/requisitions' && method === 'GET') {
      return sendJson(res, 200, { success: true, requisicoes: db.requisicoes });
    }
    if (pathname === '/api/requisitions' && method === 'POST') {
      const body = await parseBody(req);
      if (!body.produto_nome) {
        return sendJson(res, 400, { success: false, error: 'O nome do produto é obrigatório.' });
      }
      const novaReq = db.createRequisicao(body);
      return sendJson(res, 201, { success: true, requisicao: novaReq });
    }
  } catch (err) {
    return sendJson(res, 500, { success: false, error: 'Erro interno no servidor' });
  }

  // Arquivos estáticos
  let filePath = path.join(PUBLIC_DIR, pathname === '/' ? 'index.html' : pathname);
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Acesso Negado');
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      fs.readFile(path.join(PUBLIC_DIR, 'index.html'), (readErr, indexContent) => {
        if (readErr) {
          res.writeHead(404);
          return res.end('Não encontrado');
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
        res.end(indexContent);
      });
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`[GestFast ERP] Servidor rodando em http://localhost:${PORT}`);
  });
}

module.exports = server;