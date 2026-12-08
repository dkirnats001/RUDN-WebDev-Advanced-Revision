import { spawnSync } from "node:child_process";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Укажите DATABASE_URL в server/.env");

const result = spawnSync("psql", [
  "--dbname", url,
  "--set", "ON_ERROR_STOP=1",
  "--single-transaction",
  "--file", "db/schema.sql",
  "--file", "db/seed.sql",
], { stdio: "inherit" });

if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
