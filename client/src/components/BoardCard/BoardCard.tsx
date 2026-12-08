import styles from "./BoardCard.module.css";

type BoardCardProps = {
  title: string;
  isDone: boolean;
};

export function BoardCard({ title, isDone }: BoardCardProps) {
  const className = isDone ? `${styles.card} ${styles.done}` : styles.card;
  return <div className={className}>{title}</div>;
}
