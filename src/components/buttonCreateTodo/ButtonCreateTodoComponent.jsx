import styles from "./button.module.css";
export default function ButtonCreateTodoComponent({ onClick }) {
  return (
    <div className={styles.button_container}>
      <button className={styles.button} onClick={onClick}>
        <b>Add</b>
      </button>
    </div>
  );
}
