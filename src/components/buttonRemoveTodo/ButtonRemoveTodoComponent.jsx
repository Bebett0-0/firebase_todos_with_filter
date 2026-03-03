import styles from "./button.module.css";
export default function ButtonRemoveTodoComponent({ onClick }) {
  return (
    <div className={styles.remove_button_container}>
      <button className={styles.button} onClick={onClick}>
        <b>X</b>
      </button>
    </div>
  );
}
