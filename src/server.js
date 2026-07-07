const http = require('http');
const app = require('./app');

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

function startServer() {
  server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

function shutdown(signal) {
  console.log(`${signal} received, closing server...`);

  server.close(() => {
    console.log('Server closed cleanly.');
    process.exit(0);
  });
}

if (require.main === module) {
  startServer();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

module.exports = { app, server, startServer };
