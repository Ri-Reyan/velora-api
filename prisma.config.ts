import "dotenv/config";
import {
  defineConfig as ormConfig,
  postgres18,
  postgresDriver,
} from "@prisma/orm-postgres/config";
import { definePrismaConfig } from "prisma/config";
import env from "./src/config/env.js";

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: "./src/schema/**/*.prisma",
      requiredCapabilities: [...postgres18, ...postgresDriver],
    },
    db: {
      connection: env.direct_url,
    },
  }),
});
