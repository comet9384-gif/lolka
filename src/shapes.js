const WebSocket = require('ws');

let ws = null;

function ensureSocket() {
  if (ws && ws.readyState === WebSocket.OPEN) return ws;
  ws = new WebSocket(process.env.SHAPES_WS_URL, {
    headers: { Authorization: `Bearer ${process.env.SHAPES_BOT_TOKEN}` },
  });
  ws.on('open', () => {
    ws.send(JSON.stringify({ type: 'join', roomId: process.env.SHAPES_ROOM_ID }));
  });
  ws.on('error', (err) => console.error('[shapes] error:', err.message));
  return ws;
}

async function sendToShapes(text) {
  const socket = ensureSocket();
  const payload = JSON.stringify({
    type: 'message',
    roomId: process.env.SHAPES_ROOM_ID,
    text,
  });
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(payload);
    return;
  }
  await new Promise((resolve, reject) => {
    socket.once('open', () => {
      socket.send(payload);
      resolve();
    });
    socket.once('error', reject);
  });
}

module.exports = { sendToShapes };
