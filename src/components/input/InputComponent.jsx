import styles from "./input.module.css";
import useCreateTodo from "../../hooks/useCreateTodo";
export default function InputComponent({ inputValue, setInputValue }) {
  const { addTodoTolist } = useCreateTodo(inputValue, setInputValue);
  const onHandleChange = ({ target }) => {
    setInputValue(() => target.value);
  };

  return (
    <div className={styles.inputContainer}>
      <input
        className={styles.input}
        type="text"
        value={inputValue}
        onChange={onHandleChange}
        placeholder="Add something"
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            addTodoTolist();
          }
        }}
      />
    </div>
  );
}
