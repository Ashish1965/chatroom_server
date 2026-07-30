const WebSocket = require('ws');
const { WS_PORT, WS_URL } = require('./config');

// Create a WebSocket server on the configured port
const wss = new WebSocket.Server({ port: WS_PORT });

wss.on('connection', (ws) => {
  console.log('New client connected.');

  // When a message is received from a client
  ws.on('message', (message) => {
    console.log(`Received: ${message}`);
    
    // Broadcast the message to all clients except the sender
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(message); // Send the message to other clients
      }
    });
  });

  // When a client disconnects
  ws.on('close', () => {
    console.log('A client disconnected.');
  });
});

console.log(`WebSocket server is running on ${WS_URL}`);
