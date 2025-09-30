import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));


io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // When a message is sent
  socket.on("sendMessage", ({ user, text }) => {
    const message = { user, text, time: new Date().toISOString() };
    io.emit("receiveMessage", message);
  });


  //  for seen or un seen messages 
  socket.on("seenMessage", (message) => {
    io.emit("messageSeen", message);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});



