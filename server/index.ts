import express, { type ErrorRequestHandler } from "express";
import { cardsRouter } from "./routes/cards.routes.ts";

const app = express();
app.use(express.json());

app.use("/cards", cardsRouter);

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
