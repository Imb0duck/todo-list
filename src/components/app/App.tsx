import type { JSX } from "react";
import TaskList from "../list/task-list";

function App(): JSX.Element {
  return (
    <main className="todo-list">
      <TaskList />
    </main>
  );
};

export default App;
