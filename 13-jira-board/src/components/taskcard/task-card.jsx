import "./taskcard.css";

const TaskCard = () => {
  return (
    <article className="task_card">
      <p>This is Sample Text</p>
      <div className="task_card_bottom_line">
        <div className="task_card_tags"></div>
        <div className="task_delete"></div>
      </div>
    </article>
  );
};

export default TaskCard;
