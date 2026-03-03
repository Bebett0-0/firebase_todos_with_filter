import { db } from "../../firebase";
import { ref, remove } from "firebase/database";
import { useState } from "react";

export default function useRemoveTodo() {
  const [isRemoving, setIsRemoving] = useState(false);

  const removeTodoFromList = (id) => {
    setIsRemoving(true);
    const removeTodoRefDb = ref(db, `todos/${id}`);
    remove(removeTodoRefDb);
    setIsRemoving(false);
  };

  return { removeTodoFromList, isRemoving };
}
