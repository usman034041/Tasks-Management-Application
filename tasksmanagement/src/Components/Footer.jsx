import style from "./footer.module.css";
export default function Footer({ completedTasks, totalTasks, remainingTasks }) {
  return (
    <div className={style.footer}>
      <span className={style.items}>Tâches Totales: {totalTasks}</span>
      <span className={style.items}>Tâches Terminées: {completedTasks}</span>
      <span className={style.items}>Tâches Restantes: {remainingTasks}</span>
    </div>
  );
}
