import type { RequestHandler } from "express";

export const validateNewCard: RequestHandler = (req, res, next) => {
  const title = req.body?.title;
  if (typeof title !== "string" || title.trim().length === 0) {
    res.status(400).json({ message: "Введите непустое название карточки" });
    return;
  }
  next();
};
