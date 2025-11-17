const { createServer } = require("http");
const { Server } = require("socket.io");

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: { origin: "http://localhost:5173" },
});
let PlayerScores = [];

io.on("connection", (socket) => {
  socket.on("message", (message) => {
    console.log(message);
  });
  socket.on("score", (score) => {
    console.log(score);
    PlayerScores.push({ ...score, id: socket.id });
    console.log("🚀 ~ PlayerScores:", PlayerScores);
    socket.emit("playerScores", PlayerScores);

    setInterval(() => {
      socket.emit("playerScores", PlayerScores);
    }, 60000);
    // console.log(socket.id)
  });

  socket.emit("message", "Hello from the server");
});
httpServer.listen(3000, () => {
  console.log("listening on port 3000");
});
