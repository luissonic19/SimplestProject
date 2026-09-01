import { Check, Pencil, Trash2 } from "lucide-react";

import type { Task } from "../types/task";

type TaskItemProps = {
  task: Task;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
};

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  return (
    <article className={`task-item ${task.isCompleted ? "completed" : ""}`}>
      <button
        className="check-button"
        type="button"
        onClick={() => onToggle(task)}
        aria-label={task.isCompleted ? "Marcar como pendiente" : "Marcar como completada"}
      >
        {task.isCompleted && <Check size={16} />}
      </button>
      <div className="task-content">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <span>{task.isCompleted ? "Completada" : "Pendiente"}</span>
      </div>
      <div className="task-actions">
        <button className="icon-button" type="button" onClick={() => onEdit(task)} aria-label="Editar tarea">
          <Pencil size={17} />
        </button>
        <button className="icon-button danger" type="button" onClick={() => onDelete(task)} aria-label="Eliminar tarea">
          <Trash2 size={17} />
        </button>
      </div>
    </article>
  );
}
