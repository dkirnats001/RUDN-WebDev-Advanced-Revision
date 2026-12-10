import type { Request, Response } from "express";
import { createCard, deleteCard, getCard, listCards, setCardDone } from "../services/cards.service.ts";

export async function list(req: Request, res: Response): Promise<void> {
  const hideDone = req.query.hideDone;
  if (hideDone !== undefined && hideDone !== "true") {
    res.status(400).json({ message: 'Параметр hideDone должен иметь значение "true"' });
    return;
  }
  res.json(await listCards(hideDone === "true"));
}

export async function create(req: Request, res: Response): Promise<void> {
  res.status(201).json(await createCard(req.body.title));
}

function parseCardId(value: string): number | undefined {
  const id = Number(value);
  return /^[1-9]\d*$/.test(value) && id <= 2_147_483_647 ? id : undefined;
}

export async function readCard(req: Request<{ id: string }>, res: Response): Promise<void> {
  const id = parseCardId(req.params.id);
  if (id === undefined) {
    res.status(400).json({ message: "Некорректный идентификатор карточки" });
    return;
  }
  const card = await getCard(id);
  if (!card) {
    res.status(404).json({ message: "Карточка не найдена" });
    return;
  }
  res.json(card);
}

export async function remove(req: Request<{ id: string }>, res: Response): Promise<void> {
  const id = parseCardId(req.params.id);
  if (id === undefined) {
    res.status(400).json({ message: "Некорректный идентификатор карточки" });
    return;
  }
  if (!(await deleteCard(id))) {
    res.status(404).json({ message: "Карточка не найдена" });
    return;
  }
  res.sendStatus(204);
}

export async function updateCompletion(req: Request<{ id: string }>, res: Response): Promise<void> {
  const id = parseCardId(req.params.id);
  if (id === undefined) {
    res.status(400).json({ message: "Некорректный идентификатор карточки" });
    return;
  }
  const card = await setCardDone(id, req.body.isDone);
  if (!card) {
    res.status(404).json({ message: "Карточка не найдена" });
    return;
  }
  res.json(card);
}
