require("dotenv").config();
const http = require("http");
const app = require("./app");
const connectDB = require("./config/db");
const { Server } = require("socket.io");
const socketConfig = require("./config/socket");

const PORT = process.env.PORT || 5000;

// Connect DB
connectDB().catch((err) => {
  console.error("DB Connection Failed:", err);
  process.exit(1);
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"]
  }
});

// Socket configuration
socketConfig(io);

// Attach io to req BEFORE routes use it
app.use((req, res, next) => {
  req.io = io;
  next();
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
