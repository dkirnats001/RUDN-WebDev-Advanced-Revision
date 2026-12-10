import type { Request, Response } from "express";
import { createCard, deleteCard, listCards, setCardDone } from "../services/cards.service.ts";

export async function list(_req: Request, res: Response): Promise<void> {
  res.json(await listCards());
}

export async function create(req: Request, res: Response): Promise<void> {
  res.status(201).json(await createCard(req.body.title));
}

export async function remove(req: Request<{ id: string }>, res: Response): Promise<void> {
  if (!(await deleteCard(req.params.id))) {
    res.status(404).json({ message: "Карточка не найдена" });
    return;
  }
  res.sendStatus(204);
}

export async function updateCompletion(req: Request<{ id: string }>, res: Response): Promise<void> {
  const card = await setCardDone(req.params.id, req.body.isDone);
  if (!card) {
    res.status(404).json({ message: "Карточка не найдена" });
    return;
  }
  res.json(card);
}
