import { randomUUID } from "node:crypto";
import express, { type ErrorRequestHandler } from "express";

const cards = [
  { id: "1", title: "Спроектировать структуру доски", isDone: true, isUrgent: false },
  { id: "2", title: "Подключить доску к серверу", isDone: false, isUrgent: true },
  { id: "3", title: "Добавить фильтр выполненных карточек", isDone: false, isUrgent: false },
];

const app = express();
app.use(express.json());

app.get("/cards", (_req, res) => {
  res.json(cards);
});

app.post("/cards", (req, res) => {
  const title = req.body?.title;
  if (typeof title !== "string" || title.trim().length === 0) {
    res.status(400).json({ message: "Введите непустое название карточки" });
    return;
  }

  const card = { id: randomUUID(), title, isDone: false, isUrgent: false };
  cards.push(card);
  res.status(201).json(card);
});

app.delete("/cards/:id", (req, res) => {
  const index = cards.findIndex((card) => card.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ message: "Карточка не найдена" });
    return;
  }

  cards.splice(index, 1);
  res.status(204).end();
});

app.use((_req, res) => {
  res.status(404).json({ message: "Маршрут не найден" });
});

const handleError: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof SyntaxError && "type" in error && error.type === "entity.parse.failed") {
    res.status(400).json({ message: "Некорректный JSON" });
    return;
  }

  console.error(error);
  res.status(500).json({ message: "Ошибка сервера" });
};

app.use(handleError);

app.listen(3001, () => {
  console.log("Сервер запущен на http://localhost:3001");
});
