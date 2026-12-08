import express from "express";

const cards = [
  { id: "1", title: "Спроектировать структуру доски", isDone: true, isUrgent: false },
  { id: "2", title: "Подключить доску к серверу", isDone: false, isUrgent: true },
  { id: "3", title: "Добавить фильтр выполненных карточек", isDone: false, isUrgent: false },
];

const app = express();

app.get("/cards", (_req, res) => {
  res.json(cards);
});

app.listen(3001, () => {
  console.log("Сервер запущен на http://localhost:3001");
});
