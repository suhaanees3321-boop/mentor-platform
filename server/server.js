const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Backend working");
});

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("join-session", (sessionId) => {
    console.log("Joining session:", sessionId);
    socket.join(sessionId);
  });

  socket.on("code-change", ({ sessionId, code }) => {
    socket.to(sessionId).emit("code-update", code);
  });

  socket.on("send-message", ({ sessionId, message }) => {
    console.log("Message:", message, "Room:", sessionId);
    socket.to(sessionId).emit("receive-message", message);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});