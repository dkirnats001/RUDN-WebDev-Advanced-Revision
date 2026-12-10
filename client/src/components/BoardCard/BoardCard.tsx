import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCard } from "../../api/cards";
import styles from "./BoardCard.module.css";

type BoardCardProps = {
  id: string;
  title: string;
  isDone: boolean;
};

export function BoardCard({ id, title, isDone }: BoardCardProps) {
  const queryClient = useQueryClient();
  const removal = useMutation({
    mutationFn: deleteCard,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cards"] }),
  });

  return (
    <div className={styles.card}>
      <span className={isDone ? styles.done : undefined}>{title}</span>
      <button
        type="button"
        aria-label={`Удалить карточку «${title}»`}
        disabled={removal.isPending}
        onClick={() => removal.mutate(id)}
      >
        Удалить
      </button>
      {removal.isError && <p role="alert">Не удалось удалить карточку</p>}
    </div>
  );
}
