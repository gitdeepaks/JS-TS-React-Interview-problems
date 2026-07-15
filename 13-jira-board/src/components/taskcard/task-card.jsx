import Tag from "../tag/tag";
import "./taskcard.css";
import deleteIcon from "../../assets/deleteIcon.png";

const TaskCard = () => {
  return (
    <article className="task_card">
      <p className="task_text">This is Sample Text</p>
      <div className="task_card_bottom_line">
        <div className="task_card_tags">
          <Tag name="Dev" />
          <Tag name="QA" />
        </div>
        <div className="task_delete">
          <img src={deleteIcon} alt="delteIcon" className="delete_icon" />
        </div>
      </div>
    </article>
  );
};

export default TaskCard;
