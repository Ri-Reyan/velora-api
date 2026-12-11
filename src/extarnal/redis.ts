import { createClient } from "redis";
import env from "../config/env.js";

const redis = createClient({
  username: env.redis.username,
  password: env.redis.password,
  socket: {
    host: env.redis.host,
    port: env.redis.port,
  },
});

redis.on("error", (err) => console.log("Redis Client Error", err));

export default redis;
