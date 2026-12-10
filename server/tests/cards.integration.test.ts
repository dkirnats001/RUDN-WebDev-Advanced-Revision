import request from "supertest";
import { afterAll, beforeAll, expect, test } from "vitest";
import { makeBoard } from "./cardFixture.ts";

let fixture: Awaited<ReturnType<typeof makeBoard>>;
beforeAll(async () => { fixture = await makeBoard(); });
afterAll(async () => { await fixture?.close(); });

test("пять маршрутов сохраняют полный жизненный цикл карточки", async () => {
  const board = request(fixture.app);
  const title = "Карточка для интеграционной проверки";
  const initial = await board.get("/cards").expect(200);

  const created = await board.post("/cards").send({ title }).expect(201);
  expect(created.body).toMatchObject({ id: expect.any(String), title, isDone: false });
  const path = `/cards/${created.body.id}`;
  expect((await board.get(path).expect(200)).body).toEqual(created.body);

  const completed = await board.patch(path).send({ isDone: true }).expect(200);
  expect(completed.body).toEqual({ ...created.body, isDone: true });
  expect((await board.get(path).expect(200)).body).toEqual(completed.body);

  const openCards = await board.get("/cards").query({ hideDone: "true" }).expect(200);
  expect(openCards.body).toEqual(initial.body.filter((card: { isDone: boolean }) => !card.isDone));

  await board.delete(path).expect(204);
  await board.get(path).expect(404);
  expect((await board.get("/cards").expect(200)).body).toEqual(initial.body);
});
