import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import styles from "./App.module.css";
import type { Card } from "./types/card";

const cards: Card[] = [
  { id: "read", title: "Изучить материалы Темы 1", isDone: true },
  { id: "practice", title: "Выполнить задания семинара", isDone: false },
  { id: "check", title: "Проверить сборку проекта", isDone: false },
];

function App() {
  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          <BoardColumn cards={cards} />
        </div>
      </main>
    </div>
  );
}

export default App;
