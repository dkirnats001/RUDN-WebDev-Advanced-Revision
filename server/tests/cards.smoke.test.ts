import { once } from "node:events";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, expect, test } from "vitest";
import { makeBoard } from "./cardFixture.ts";

let fixture: Awaited<ReturnType<typeof makeBoard>> | undefined;
let server: ReturnType<Awaited<ReturnType<typeof makeBoard>>["app"]["listen"]> | undefined;
let origin: string;

beforeAll(async () => {
  fixture = await makeBoard();
  server = fixture.app.listen(0, "127.0.0.1");
  await once(server, "listening");
  origin = "http://127.0.0.1:" + (server.address() as AddressInfo).port;
});

afterAll(async () => {
  try {
    if (server?.listening) await new Promise<void>((resolve, reject) => {
      server!.close(error => error ? reject(error) : resolve());
    });
  } finally {
    await fixture?.close();
  }
});

test("доска открывается без авторизации и возвращает карточки", async () => {
  const response = await fetch(origin + "/cards");
  expect(response.status).toBe(200);
  expect(response.headers.get("content-type")).toContain("application/json");
  const cards = await response.json();
  expect(cards).toHaveLength(3);
  expect(cards[0]).toMatchObject({ id: "1", isDone: true });
});

test("неизвестный маршрут отвечает 404 в JSON", async () => {
  const response = await fetch(origin + "/missing");
  expect(response.status).toBe(404);
  expect(response.headers.get("content-type")).toContain("application/json");
  expect(await response.json()).toEqual({ message: "Маршрут не найден" });
});
