const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public")); // frontend için public klasörü

io.on("connection", (socket) => {
  console.log("Bir kullanıcı bağlandı");

  socket.on("chat message", (msg) => {
    io.emit("chat message", msg); // tüm kullanıcılara mesajı gönder
  });

  socket.on("disconnect", () => {
    console.log("Bir kullanıcı ayrıldı");
  });
});

server.listen(3000, () => {
  console.log("Chat server http://localhost:3000 adresinde çalışıyor");
});
