import { Router } from "express";
import { create, list, remove, updateCompletion } from "../controllers/cards.controller.ts";

import { validateCardCompletion } from "../middleware/validateCardCompletion.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";

export const cardsRouter = Router();

cardsRouter.get("/", list);
cardsRouter.post("/", validateNewCard, create);
cardsRouter.delete("/:id", remove);
cardsRouter.patch("/:id", validateCardCompletion, updateCompletion);
