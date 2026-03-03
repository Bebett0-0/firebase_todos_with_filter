import { useState } from "react";
import styles from "./app.module.css";
import InputComponent from "../src/components/input/InputComponent";
import useRenderTodoList from "./hooks/useRenderTodoList";
import useCreateTodo from "./hooks/useCreateTodo";
import useRemoveTodo from "./hooks/useRemoveTodo";
import ButtonCreateTodoComponent from "./components/buttonCreateTodo/ButtonCreateTodoComponent";
import ButtonRemoveTodoComponent from "./components/buttonRemoveTodo/ButtonRemoveTodoComponent";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [searchValue, setSearchValue] = useState("");

  const { todos } = useRenderTodoList();
  const { addTodoTolist } = useCreateTodo(inputValue, setInputValue);
  const { removeTodoFromList } = useRemoveTodo();

  // Фильтруем todos по поисковой строке
  const filteredTodos = Object.entries(todos || {}).filter(([id, { text }]) =>
    text.toLowerCase().includes(searchValue.toLowerCase()),
  );

  return (
    <div className={styles.body_app}>
      <h1 className={styles.header}>Add your quest</h1>
      <div className={styles.app}>
        <div className={styles.inputContainer}>
          <InputComponent
            inputValue={inputValue}
            setInputValue={setInputValue}
          />
          <ButtonCreateTodoComponent onClick={addTodoTolist} />
        </div>

        <div className={styles.inputContainer}>
          <input
            className={styles.input}
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Поиск задач..."
          />
        </div>

        <div className={styles.list_container}>
          <ul className={styles.list}>
            {filteredTodos.length === 0 ? (
              <h1>Задач нет</h1>
            ) : (
              filteredTodos.map(([id, { text }]) => {
                return (
                  <li key={id} className={styles.list_element}>
                    <div className={styles.list_item_text}>{text}</div>

                    <ButtonRemoveTodoComponent
                      onClick={() => removeTodoFromList(id)}
                    />
                  </li>
                );
              })
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
