import knex from "knex";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const databaseFile =
  process.env.DB_FILE || path.join(process.cwd(), "database.sqlite");

export const db = knex({
  client: "sqlite3",
  connection: {
    filename: databaseFile,
  },
  useNullAsDefault: true,
});

export default db;
