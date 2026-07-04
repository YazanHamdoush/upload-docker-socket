const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const http = require("http"); 
const { Server } = require("socket.io"); 

dotenv.config();

const app = express();
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

const uploadRoutes = require("./src/routes/upload.routes");
app.use("/api/v1/upload", uploadRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Upload + Docker + Socket.IO API is running" });
});

io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on("chat:join", (data) => {
    console.log(`${data.username} joined`);
    socket.broadcast.emit("chat:message", {
      username: "System",
      text: `${data.username} has joined the room.`
    });
  });

  socket.on("chat:message", (data) => {
    io.emit("chat:message", data);
  });

  socket.on("chat:typing", (data) => {
    socket.broadcast.emit("chat:typing", data);
  });

  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

const mongoURI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/upload-docker-socket";

mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
    const PORT = process.env.PORT || 4000;
    
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB Connection Error:", err.message);
  });