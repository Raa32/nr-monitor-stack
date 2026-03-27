const http = require('http');
const os = require('os');

const server = http.createServer((req, res) => {
  const data = {
    hostname: os.hostname(),
    platform: os.platform(),
    uptime_seconds: Math.floor(process.uptime()),
    memory: {
      total_mb: Math.round(os.totalmem() / 1024 / 1024),
      free_mb: Math.round(os.freemem() / 1024 / 1024)
    },
    timestamp: new Date().toISOString()
  };
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data, null, 2));
});

server.listen(3000, () => {
  console.log('Metrics server running on http://localhost:3000');
});
