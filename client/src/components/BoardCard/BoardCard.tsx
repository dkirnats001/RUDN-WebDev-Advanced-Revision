import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCard, updateCardCompletion } from "../../api/cards";
import styles from "./BoardCard.module.css";

type BoardCardProps = {
  id: string;
  title: string;
  isDone: boolean;
};

export function BoardCard({ id, title, isDone }: BoardCardProps) {
  const queryClient = useQueryClient();
  const deletion = useMutation({
    mutationFn: deleteCard,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cards"] }),
  });

  const completion = useMutation({
    mutationFn: (nextValue: boolean) => updateCardCompletion(id, nextValue),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cards"] }),
  });
  const isPending = deletion.isPending || completion.isPending;

  return (
    <div className={styles.card}>
      <label>
        <input
          type="checkbox"
          aria-label={`Карточка «${title}» выполнена`}
          checked={isDone}
          disabled={isPending}
          onChange={(event) => completion.mutate(event.currentTarget.checked)}
        />
        <span className={isDone ? styles.done : undefined}>{title}</span>
      </label>
      <button
        type="button"
        aria-label={`Удалить карточку «${title}»`}
        disabled={isPending}
        onClick={() => deletion.mutate(id)}
      >
        Удалить
      </button>
      {completion.isError && <p role="alert">Не удалось изменить отметку карточки</p>}
      {deletion.isError && <p role="alert">Не удалось удалить карточку</p>}
    </div>
  );
}
