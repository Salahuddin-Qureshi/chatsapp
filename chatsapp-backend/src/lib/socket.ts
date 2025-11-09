import { Server, Socket } from "socket.io";

let io: Server | null = null;

export const initSocket = (server: Server) => {
  io = server;
  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io server has not been initialized");
  }
  return io;
};

export type SocketWithUser = Socket & {
  data: {
    user?: {
      id: string;
      email: string;
    };
  };
};

