import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { loadEnvFile } from "node:process";
import pg from "pg";

const testDatabase = "kanban_test";

export async function makeBoard() {
  loadEnvFile(".env.test");
  const connectionString = process.env.DATABASE_URL;
  const url = connectionString ? new URL(connectionString) : undefined;
  if (!url || url.pathname !== "/" + testDatabase) {
    throw new Error("DATABASE_URL для тестов должен указывать на kanban_test");
  }

  const schema = "cards_test_" + randomUUID().replaceAll("-", "");
  const admin = new pg.Client({ connectionString });
  await admin.connect();
  let created = false;
  let pool: pg.Pool | undefined;
  try {
    const { rows } = await admin.query<{ name: string }>("SELECT current_database() AS name");
    if (rows[0].name !== testDatabase) throw new Error("Подключена не тестовая база");

    const [ddl, seed] = await Promise.all([
      readFile(new URL("../db/schema.sql", import.meta.url), "utf8"),
      readFile(new URL("../db/seed.sql", import.meta.url), "utf8"),
    ]);
    await admin.query(`CREATE SCHEMA ${schema}`);
    created = true;
    await admin.query(`SET search_path TO ${schema}`);
    await admin.query(ddl);
    await admin.query(seed);

    url.searchParams.set("options", "-c search_path=" + schema);
    process.env.DATABASE_URL = url.href;
    ({ pool } = await import("../db/pool.ts"));
    const { app } = await import("../app.ts");
    return { app, close };
  } catch (error) {
    await close();
    throw error;
  }

  async function close(): Promise<void> {
    try {
      await pool?.end();
      if (created) await admin.query(`DROP SCHEMA ${schema} CASCADE`);
    } finally {
      await admin.end();
    }
  }
}
