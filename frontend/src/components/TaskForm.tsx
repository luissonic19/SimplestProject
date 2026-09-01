import { FormEvent, useEffect, useState } from "react";

import type { Task, TaskPayload } from "../types/task";

type TaskFormProps = {
  task?: Task | null;
  isSubmitting: boolean;
  onSubmit: (payload: TaskPayload) => Promise<void>;
  onCancelEdit?: () => void;
};

export function TaskForm({ task, isSubmitting, onSubmit, onCancelEdit }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    setTitle(task?.title ?? "");
    setDescription(task?.description ?? "");
  }, [task]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await onSubmit({
      title: title.trim(),
      description: description.trim() || null
    });

    if (!task) {
      setTitle("");
      setDescription("");
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="field-group task-field">
        <label htmlFor="task-title">Titulo</label>
        <input
          id="task-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Ej. Preparar README"
          maxLength={150}
          required
        />
      </div>
      <div className="field-group task-field">
        <label htmlFor="task-description">Descripcion</label>
        <textarea
          id="task-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Detalle breve de la tarea"
          maxLength={500}
          rows={4}
        />
      </div>
      <div className="form-actions">
        {task && (
          <button type="button" className="secondary-button" onClick={onCancelEdit}>
            Cancelar
          </button>
        )}
        <button type="submit" disabled={isSubmitting || !title.trim()}>
          {isSubmitting ? "Guardando..." : task ? "Actualizar" : "Crear tarea"}
        </button>
      </div>
    </form>
  );
}
