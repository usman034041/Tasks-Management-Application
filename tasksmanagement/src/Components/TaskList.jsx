import TaskListItems from "./TaskListItem";
import style from "./TaskList.module.css";
export default function TaskList({ tasks, setTasks }) {
  const sliceSortedTasks = tasks
    .slice()
    .sort((a, b) => Number(a.done) - Number(b.done));
  return (
    <>
      <div className={style.taskList}>
        {sliceSortedTasks.map((item) => (
          <TaskListItems
            key={item.name}
            item={item}
            setTasks={setTasks}
            tasks={tasks}
          />
        ))}
      </div>
    </>
  );
}
