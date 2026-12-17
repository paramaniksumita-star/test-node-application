const fs = require('node:fs');
const http = require('node:http');
const { randomUUID } = require('node:crypto');
const path = require('node:path');

const port = Number(process.env.PORT || 3021);
const serviceName = process.env.SERVICE_NAME || 'test-node-application';
const logFilePath = process.env.LOG_FILE_PATH || './logs/test-node-application.log';
fs.mkdirSync(path.dirname(logFilePath), { recursive: true });

function log(level, message, requestId, error, statusCode) {
  const sourceLocation = error?.stack?.match(/\(([^()]+):(\d+):\d+\)/);
  const entry = {
    '@timestamp': new Date().toISOString(),
    'log.level': level,
    'service.name': serviceName,
    'request.id': requestId,
    'http.response.status_code': statusCode,
    message,
    ...(error ? {
      error: { message: error.message, stack: error.stack },
      'error.file.path': sourceLocation?.[1] || null,
      'error.line.number': sourceLocation ? Number(sourceLocation[2]) : null
    } : {})
  };
  fs.appendFileSync(logFilePath, `${JSON.stringify(entry)}\n`);
  console.log(JSON.stringify(entry));
}

const server = http.createServer((request, response) => {
  const requestId = request.headers['x-request-id'] || randomUUID();
  const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);

  if (request.method === 'GET' && url.pathname === '/health') {
    log('info', 'Health check succeeded', requestId, null, 200);
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ success: true, service: serviceName, requestId }));
    return;
  }

  if (request.method === 'GET' && url.pathname === '/success') {
    log('info', 'Sample operation completed successfully', requestId, null, 200);
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ success: true, service: serviceName, requestId }));
    return;
  }

  if (request.method === 'GET' && url.pathname === '/error') {
    const error = new Error('Sample Node.js application error for alert testing');
    log('error', 'Sample operation failed', requestId, error, 500);
    response.writeHead(500, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({
      success: false,
      service: serviceName,
      requestId,
      error: error.message
    }));
    return;
  }

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 5a88873 (Initial Node.js test application)
  if (request.method === 'GET' && url.pathname === '/coding-error') {
    try {
      const profile = null;
      const displayName = profile.name;
      response.writeHead(200, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ success: true, displayName, requestId }));
    } catch (error) {
      log('error', 'Intentional coding error: reading name from a null profile', requestId, error, 500);
      response.writeHead(500, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({
        success: false,
        service: serviceName,
        requestId,
        error: error.message
      }));
    }
    return;
  }

<<<<<<< HEAD
=======
>>>>>>> origin/main
=======
>>>>>>> 5a88873 (Initial Node.js test application)
  log('warn', 'Route not found', requestId, null, 404);
  response.writeHead(404, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify({ success: false, error: 'Route not found', requestId }));
});

server.listen(port, '0.0.0.0', () => {
  console.log(`${serviceName} listening on port ${port}`);
});
