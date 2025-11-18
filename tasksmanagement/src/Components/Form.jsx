import { useState } from "react";
import style from "./Form.module.css";
export default function Form({ tasks, setTasks }) {
  const [task, setTask] = useState({ name: "", done: false });
  function handleTask(e) {
    e.preventDefault();

    setTasks([...tasks, task]);
    setTask({ name: "", done: false });
  }
  return (
    <>
      <form className={style.taskForm} onSubmit={handleTask}>
        <div className={style.inputButtonContainer}>
          <input
            className={style.modernInput}
            onChange={(e) => setTask({ name: e.target.value, done: false })}
            type="text"
            placeholder="Ajouter une Tâche"
            value={task.name}
          />
          <button className={style.modernButton} type="submit">
            ADD
          </button>
        </div>
      </form>
    </>
  );
}
