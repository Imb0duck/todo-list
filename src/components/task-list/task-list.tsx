import { useState, type JSX } from "react";
import { useTasks, addTask } from "../../store/useTaskStorage";
import TaskCard from '../task/task-card';
import { Filter } from "../../const";
import { Plus } from "lucide-react";
import "./task-list.css";

function TaskList(): JSX.Element {
  const tasks = useTasks();
  const [filter, setFilter] = useState<string>(Filter.All);

  const filteredTasks = tasks.filter((task) => {
    switch(filter){
        case Filter.Active:
            return !task.status;
        case Filter.Completed:
            return task.status;
        default:
            return true;
    }
  });

  const activeCount = tasks.reduce((count, task) => count + (task.status ? 0 : 1), 0);

  return (
    <div className="task-list">
      <h2 className="task-list__title">Список задач</h2>
      <span className="task-list__active-task-count">Активных задач: {activeCount}</span>
      <div className="task-list__options">
        <button className="task-list__button active-button" onClick={addTask}><Plus size={20}/></button>

        <select className="task-list__filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value={Filter.All}>Все</option>
          <option value={Filter.Active}>Активные</option>
          <option value={Filter.Completed}>Завершённые</option>
        </select>
      </div>

      <div className="task-list__list">
        {filteredTasks.length > 0 ?
          filteredTasks.map((task) => <TaskCard key={task.id} taskInfo={task} />) : 
          <p className="task-list__no-tasks">Нет поставленных задач</p>
        }
      </div>      
    </div>
  );
};

export default TaskList;
