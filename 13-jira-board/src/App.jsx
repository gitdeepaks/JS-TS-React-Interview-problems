import "./App.css";
import Taskform from "./components/taskform/task-form";
import TaskColumn from "./components/TaskColumn/task-colum";

import closedIcon from "./assets/closedIcon.png";
import readyForDev from "./assets/readyForDev.png";
import inProgress from "./assets/inProgress.png";
import readyForTest from "./assets/readyForTest.png";

const App = () => {
  return (
    <div className="app">
      <h1
        style={{
          textAlign: "center",
          margin: "50px",
        }}
      >
        Jira Board
      </h1>
      <Taskform />
      <main className="app_main">
        <TaskColumn title={"Ready For Developement"} icon={readyForDev} />
        <TaskColumn title={"In Progress"} icon={inProgress} />
        <TaskColumn title={"Ready For Test"} icon={readyForTest} />
        <TaskColumn title={"Closed"} icon={closedIcon} />
      </main>
    </div>
  );
};

export default App;
