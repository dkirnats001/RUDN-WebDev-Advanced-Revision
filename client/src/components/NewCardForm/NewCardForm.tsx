import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCard } from "../../api/cards";
import styles from "./NewCardForm.module.css";

export function NewCardForm() {
  const [title, setTitle] = useState("");
  const hasTitle = title.trim().length > 0;
  const queryClient = useQueryClient();
  const { mutate, isPending, isError } = useMutation({
    mutationFn: createCard,
    onSuccess: async () => {
      setTitle("");
      await queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        if (hasTitle && !isPending) mutate(title);
      }}
    >
      <input
        className={styles.input}
        aria-label="Название карточки"
        placeholder="Название карточки"
        value={title}
        disabled={isPending}
        onChange={(event) => setTitle(event.target.value)}
      />
      <button className={styles.button} type="submit" disabled={!hasTitle || isPending}>
        Добавить
      </button>
      {isError && <p role="alert">Не удалось создать карточку</p>}
    </form>
  );
}
