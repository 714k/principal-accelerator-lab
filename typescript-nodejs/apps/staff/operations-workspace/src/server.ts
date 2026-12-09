import { createServer } from 'node:http';

// Independent TypeScript/Node.js scaffold. Domain features belong to the milestone below.
const app = {"id":"operations-workspace","area":"staff","wave":4,"title":"Operations Workspace"} as const;
const port = Number(process.env.PORT ?? 3104);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be between 1 and 65535');

const server = createServer((request, response) => {
  response.setHeader('content-type', 'application/json; charset=utf-8');
  if (request.method === 'GET' && request.url === '/health') {
    response.writeHead(200).end(JSON.stringify({status: 'ok', app: app.id}));
    return;
  }
  if (request.method === 'GET' && request.url === '/') {
    response.writeHead(200).end(JSON.stringify({...app, status: 'scaffolded'}));
    return;
  }
  response.writeHead(404).end(JSON.stringify({error: 'not_found'}));
});
server.listen(port, () => console.log(app.id + ' listening on http://localhost:' + port));
process.once('SIGINT', () => server.close());
process.once('SIGTERM', () => server.close());
