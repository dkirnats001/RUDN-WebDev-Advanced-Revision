import { Router } from "express";
import { create, list, remove } from "../controllers/cards.controller.ts";

import { validateNewCard } from "../middleware/validateNewCard.ts";

export const cardsRouter = Router();

cardsRouter.get("/", list);
cardsRouter.post("/", validateNewCard, create);
cardsRouter.delete("/:id", remove);
