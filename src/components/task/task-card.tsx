import { useState, type JSX } from "react";
import type { Task } from "../../types/task";
import { removeTask, toggleTask, updateTask } from "../../store/useTaskStorage";
import './task-card.css';
import checkedIcon from '../../assets/checked.svg';
import uncheckedIcon from '../../assets/unchecked.svg';
import { X, Pencil, PencilOff } from "lucide-react";

type TaskProps = {
  taskInfo: Task;
}
  
function TaskCard({ taskInfo }: TaskProps): JSX.Element{
    const { id, text, status } = taskInfo;
    const [isEditing, setIsEditing] = useState(false);
    const [currentText, setCurrentText] = useState(text);

    const handleToggle = () => {
        if (isEditing) return;
        toggleTask(id);
    }

    const handleSave = () => {
        updateTask(id, currentText.trim());
        setIsEditing(false);
    };

    const handleRemove = (evt: React.MouseEvent) => {
        evt.stopPropagation();
        removeTask(id);
    }

  return (
    <article className="task-card" onClick={handleToggle}>
        <img className="task-card__image" src={status ? checkedIcon : uncheckedIcon} alt="task status"/>
        {isEditing ?
          <input className="task-card__text" value={currentText} autoFocus
            onChange={(e) => setCurrentText(e.target.value)}
            onKeyDown={(e) => (e.key === "Enter") && handleSave()}/> : 
          <span className={status ? "task-card__text completed" : "task-card__text"}>{text}</span>
        }
      
      <div className="task-card__buttons">
        {isEditing ?
            <button className="task-card__button active-button"
              onClick={(e) => {
                  e.stopPropagation();
                  handleSave();
                  }}><PencilOff size={20}/></button> :
            <button className="task-card__button active-button"
              onClick={(e) => {
                e.stopPropagation();
                setIsEditing(true)
              }}><Pencil size={20}/></button>
        }
        <button className="task-card__button active-button" onClick={handleRemove}><X size={20}/></button>
      </div>
    </article>
  )};

export default TaskCard;
