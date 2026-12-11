import "dotenv/config";

const env = {
  port: process.env.PORT,
  direct_url: process.env.DIRECT_URL,
  redis: {
    username: process.env.REDIS_USERNAME,
    password: process.env.REDIS_PASSWORD,
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
  },
};

export default env;
