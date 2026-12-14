import { createServer } from 'node:http';
import next from 'next';
import { handleReports as reports } from '../api/reports.js';
import { openLocalReports } from './reports/local-store.mjs';

const hostname = 'localhost';
const port = Number(process.env.PORT || 4321);
const app = next({ dev: true, hostname, port });
const handle = app.getRequestHandler();

async function handleReports(req, res, url) {
  res.setHeader('Cache-Control', 'no-store');
  const ip = req.socket.remoteAddress;
  if (!['::1', '127.0.0.1', '::ffff:127.0.0.1'].includes(ip)) {
    res.writeHead(403).end();
    return;
  }
  const before = url.searchParams.getAll('before');
  req.query = { before: before.length > 1 ? before : before[0] };

  if (req.method === 'POST') {
    const chunks = [];
    let bytes = 0;
    for await (const chunk of req.iterator({ destroyOnReturn: false })) {
      bytes += chunk.length;
      if (bytes > 8192) {
        res.writeHead(413).end();
        req.resume();
        return;
      }
      chunks.push(chunk);
    }
    try {
      req.body = JSON.parse(Buffer.concat(chunks).toString());
    } catch {
      res.writeHead(400).end();
      return;
    }
  }

  res.status = status => {
    res.statusCode = status;
    return res;
  };
  res.json = data => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(data));
  };
  await reports(req, res, { getStore: () => localReports.store, token: localReports.token, rateSecret: localReports.token, ip });
}

await app.prepare();
const localReports = openLocalReports('.cache/local-reports');
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${hostname}:${port}`);
    if (url.pathname === '/api/reports' || url.pathname === '/api/reports/') {
      await handleReports(req, res, url);
    } else {
      await handle(req, res);
    }
  } catch {
    if (!res.headersSent) res.statusCode = 500;
    res.end();
  }
}).listen(port, () => {
  console.log(`로컬 신고 운영자 토큰 파일: ${localReports.tokenPath}`);
  console.log(`개발 서버 http://${hostname}:${port}`);
});
