import { useState } from "react";
import Form from "./Form";
import TaskList from "./TaskList";
import Footer from "./Footer";

export default function Task() {
  const [tasks, setTasks] = useState([]);
  const completedTasks = tasks.filter((Task) => Task.done).length;
  const totalTasks = tasks.length;
  const remainingTasks = totalTasks - completedTasks;
  return (
    <>
      <div>
        <Form tasks={tasks} setTasks={setTasks} />
        <TaskList tasks={tasks} setTasks={setTasks} />
        <Footer
          completedTasks={completedTasks}
          totalTasks={totalTasks}
          remainingTasks={remainingTasks}
        />
      </div>
    </>
  );
}
