// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {
  res.send("ESP32 Car Backend Running");
});

// WebSocket connection
io.on('connection', (socket) => {
  console.log('Client connected');

  // Receive control commands from frontend
  socket.on('control', (cmd) => {
    console.log("Control command:", cmd);
    // Forward to ESP32
    io.emit('esp32-control', cmd);
  });

  // Receive sensor data from ESP32
  socket.on('sensor-data', (data) => {
    console.log("Sensor data:", data);
    // Broadcast to all clients
    io.emit('telemetry', data);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
