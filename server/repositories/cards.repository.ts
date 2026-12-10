import { pool } from "../db/pool.ts";
import type { Card } from "../types/card.ts";

type CardRow = {
  id: number;
  title: string;
  is_done: boolean;
  is_urgent: boolean;
};

function toCard(row: CardRow): Card {
  return {
    id: String(row.id),
    title: row.title,
    isDone: row.is_done,
    isUrgent: row.is_urgent,
  };
}

export async function listCards(hideDone = false): Promise<Card[]> {
  const result = await pool.query<CardRow>(
    hideDone
      ? "SELECT id, title, is_done, is_urgent FROM cards WHERE is_done = $1 ORDER BY id"
      : "SELECT id, title, is_done, is_urgent FROM cards ORDER BY id",
    hideDone ? [false] : [],
  );
  return result.rows.map(toCard);
}

export async function getCard(id: number): Promise<Card | undefined> {
  const { rows } = await pool.query<CardRow>(
    "SELECT id, title, is_done, is_urgent FROM cards WHERE id = $1",
    [id],
  );
  return rows.length > 0 ? toCard(rows[0]) : undefined;
}

export async function insertCard(title: string, ownerId: number): Promise<Card> {
  const result = await pool.query<CardRow>(
    "INSERT INTO cards (title, owner_id) VALUES ($1, $2) RETURNING id, title, is_done, is_urgent",
    [title, ownerId],
  );
  return toCard(result.rows[0]);
}

export async function deleteCard(id: number): Promise<boolean> {
  const result = await pool.query("DELETE FROM cards WHERE id = $1", [id]);
  return result.rowCount === 1;
}

export async function setCardDone(id: number, done: boolean): Promise<Card | undefined> {
  const result = await pool.query<CardRow>(
    "UPDATE cards SET is_done = $2 WHERE id = $1 RETURNING id, title, is_done, is_urgent",
    [id, done],
  );
  const row = result.rows[0];
  return row ? toCard(row) : undefined;
}
