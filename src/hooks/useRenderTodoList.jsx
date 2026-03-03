import { useEffect, useState } from "react";
import { db } from "../../firebase.js";
import { ref, onValue, set, get } from "firebase/database";
export default function useRenderTodoList() {
  const [todos, setTodos] = useState([]);
  // const [counterForTree, serCounterForTree] = useState(0);

  useEffect(() => {
    const currentDate = new Date().getDate();
    // const getDayOfDate = currentDate.getDate();
    console.log("Day: ", currentDate);
    const todosDbRef = ref(db, "todos");
    const dateDbref = ref(db, "date");
    // console.log("dateDbref: ", dateDbref);
    set(dateDbref, {
      lastResetDate: currentDate,
    }).then(() => {
      get(dateDbref).then((snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          console.log("lastResetDate:", data.lastResetDate);
        }
      });
    });

    return onValue(todosDbRef, (snapshot) => {
      const loadedTodoList = snapshot.val() || {};
      setTodos(loadedTodoList);
    });
  }, []);

  return { todos };
}
