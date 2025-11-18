import style from "./TaskListItem.module.css";
export default function TaskListItems({ item, tasks, setTasks }) {
  function handleDelete(item) {
    setTasks(tasks.filter((Task) => Task !== item));
  }
  function handleDone(name) {
    setTasks(
      tasks.map((Task) =>
        Task.name === name ? { ...Task, done: !Task.done } : Task
      )
    );
  }
  const markAsCompleted = item.done ? style.completed : "";
  return (
    <>
      <div className={style.taskListItems}>
        <div className={style.taskListItemsName}>
          <span
            className={markAsCompleted}
            onClick={() => handleDone(item.name)}
          >
            {item.name}
          </span>
          <span>
            <button
              onClick={() => handleDelete(item)}
              className={style.deleteButton}
            >
              X
            </button>
          </span>
        </div>

        <hr className={style.line} />
      </div>
    </>
  );
}
