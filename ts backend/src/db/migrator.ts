import { Umzug, SequelizeStorage } from "umzug";
import sequelize from "./db";

export const migrator = new Umzug({
  migrations: {
    glob: "src/migration/*.ts",
  },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize }),
  logger: undefined,
});
