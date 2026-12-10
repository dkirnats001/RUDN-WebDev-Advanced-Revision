import * as cardsRepository from "../repositories/cards.repository.ts";

// Временно, до темы 6: все карточки принадлежат пользователю из seed.sql.
const CURRENT_USER_ID = 1;

export const listCards = cardsRepository.listCards;
export const getCard = cardsRepository.getCard;
export const deleteCard = cardsRepository.deleteCard;
export const setCardDone = cardsRepository.setCardDone;

export async function createCard(title: string) {
  return cardsRepository.insertCard(title, CURRENT_USER_ID);
}
