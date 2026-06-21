import Fastify from "fastify";
import { Server as SocketIOServer } from "socket.io";

import { PROTOTYPE_NETWORK_STATUS } from "@the-game/shared";

import { healthPayload } from "./health";

const server = Fastify({
  logger: true
});

server.get("/health", async () => healthPayload());

server.get("/realtime/status", async () => ({
  ok: true,
  transport: "socket.io",
  status: PROTOTYPE_NETWORK_STATUS
}));

const port = Number(process.env.PORT ?? 3333);
const host = process.env.HOST ?? "0.0.0.0";

const start = async () => {
  try {
    await server.listen({ port, host });

    const io = new SocketIOServer(server.server, {
      cors: { origin: true }
    });

    io.on("connection", (socket) => {
      socket.emit("prototype:status", {
        status: PROTOTYPE_NETWORK_STATUS
      });
    });
  } catch (error) {
    server.log.error(error);
    process.exit(1);
  }
};

void start();
