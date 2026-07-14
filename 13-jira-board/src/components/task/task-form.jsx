import Tag from "../tag/tag";
import "./taskform.css";

const Taskform = () => {
  return (
    <header className="app_headder">
      <form action="task_input">
        <input
          type="text"
          placeholder="Enter task Details"
          className="task_input"
        />
        <div className="task_form_bottom">
          <div className="">
            <Tag name={"Dev"} />
            <Tag name={"Test"} />
            <Tag name={"Prod"} />
          </div>
          <div className="">
            <select className="task_status" name="" id="">
              <option value="Ready For development">
                Ready For development
              </option>
              <option value="In Progress">In Progress</option>
              <option value="Ready for Test"> Ready for Test</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
          <button className="task_submit" type="submit">
            + Add
          </button>
        </div>
      </form>
    </header>
  );
};

export default Taskform;
