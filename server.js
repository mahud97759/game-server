const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.get("/", (req, res) => res.send("OK"));

io.on("connection", (socket) => {
  socket.on("join_room", (roomId) => socket.join(roomId));
  socket.on("move", ({ roomId, data }) => {
    socket.to(roomId).emit("move", { id: socket.id, data });
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log("Running on", PORT));
