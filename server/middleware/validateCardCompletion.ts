import type { RequestHandler } from "express";

export const validateCardCompletion: RequestHandler = (req, res, next) => {
  if (typeof req.body?.isDone !== "boolean") {
    res.status(400).json({ message: "Поле isDone должно быть логическим значением" });
    return;
  }
  next();
};
