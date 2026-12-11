import { createServer } from "http";
import app from "./app.js";
import env from "./config/env.js";
import redis from "./extarnal/redis.js";
import prismaConfig from "../prisma.config.js";
import { db } from "./extarnal/prisma/db.js";

const port = env.port || 4000;

const bootstrap = async () => {
  const server = createServer(app);

  try {
    await redis.connect();
    await redis.set("foo", "bar");
    console.log("✅ Redis connected successfully");
  } catch (error) {
    process.exit(1);
  }

  try {
    await db.connect();
    console.log("✅ Database connected successfully");
  } catch (error) {
    process.exit(1);
  }

  server.listen(port, () => {
    console.log(`✅ Server is running on ${port}`);
  });

  const shutdown = async (signal: string) => {
    console.log(`\n🛑 Received ${signal}. Shutting down gracefully...`);

    const cleanup = async () => {
      try {
        await redis.disconnect();
        console.info("🛑 Redis disconnected");
      } catch (err) {
        console.error("🛑 Error during shutdown cleanup:", err);
      }

      console.info("✅ Shutdown complete");
      process.exit(0);
    };

    server.close(() => {
      console.info("HTTP server closed");
      void cleanup();
    });

    setTimeout(() => {
      console.error("⚠️ Force shutdown after timeout");
      process.exit(1);
    }, 10_000);
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));

  process.on("unhandledRejection", (reason: unknown) => {
    console.error("💥 Unhandled Promise Rejection:", reason);
    shutdown("unhandledRejection");
  });

  process.on("uncaughtException", (err: Error) => {
    console.error("💥 Uncaught Exception:", err);
    shutdown("uncaughtException");
  });
};

void bootstrap();
