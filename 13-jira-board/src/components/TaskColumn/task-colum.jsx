import TaskCard from "../taskcard/task-card";
import "./taskcolumn.css";

const TaskColumn = ({ title, icon }) => {
  return (
    <section className="task_column">
      <h2 className="task_column_heading">
        <img src={icon} alt="icon" className="task_column_icons" />
        {title}
      </h2>
      <TaskCard />
    </section>
  );
};

export default TaskColumn;
