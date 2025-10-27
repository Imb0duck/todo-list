import type { JSX } from "react";
import TaskList from "../task-list/task-list";
import "./App.css";

function App(): JSX.Element {
  return (
    <main className="todo-list">
      <TaskList />
    </main>
  );
};

export default App;
