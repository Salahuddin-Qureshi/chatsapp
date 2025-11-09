import "dotenv/config";
import http from "http";
import { Server } from "socket.io";
import app from "./app";
import { env } from "./config/env";
import { initSocket, SocketWithUser } from "./lib/socket";
import { verifyToken } from "./utils/jwt";

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  },
});

io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) {
    return next(new Error("Unauthorized"));
  }

  try {
    const payload = verifyToken<{ sub: string; email: string }>(token);
    (socket as SocketWithUser).data.user = {
      id: payload.sub,
      email: payload.email,
    };
    return next();
  } catch (error) {
    return next(new Error("Unauthorized"));
  }
});

io.on("connection", (socket: SocketWithUser) => {
  const userId = socket.data.user?.id;
  if (userId) {
    socket.join(userId);
  }

  socket.on("conversation:join", (conversationId: string) => {
    socket.join(conversationId);
  });

  socket.on("conversation:leave", (conversationId: string) => {
    socket.leave(conversationId);
  });
});

initSocket(io);

server.listen(env.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`🚀 Chatsapp API ready on port ${env.PORT}`);
});

const gracefulShutdown = async () => {
  await io.close();
  server.close(() => {
    process.exit(0);
  });
};

process.on("SIGINT", gracefulShutdown);
process.on("SIGTERM", gracefulShutdown);

