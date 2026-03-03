// import { useState } from "react";
import { ref, push } from "firebase/database";
import { db } from "../../firebase";

export default function useCreateTodo(inputValue, setInputValue) {
  // const [isCreating, setIsCreating] = useState(false);

  const addTodoTolist = () => {
    // setIsCreating(true);
    if (!inputValue) return;

    const todoDbRef = ref(db, "todos");
    push(todoDbRef, {
      text: inputValue.trim(),
    })
      .then((response) => console.log("Todo is Created!", response))
      .finally(() => setInputValue(""));
  };
  return { addTodoTolist };
}
