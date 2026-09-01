import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { CheckCircle2, ClipboardList, Clock3, PlusCircle } from "lucide-react";

import * as tasksApi from "../api/tasks.api";
import { Layout } from "../components/Layout";
import { TaskForm } from "../components/TaskForm";
import { TaskList } from "../components/TaskList";
import type { Task, TaskPayload } from "../types/task";

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message ?? "No se pudo completar la operacion";
  }

  return "No se pudo completar la operacion";
}

export function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const completedCount = useMemo(() => tasks.filter((task) => task.isCompleted).length, [tasks]);

  useEffect(() => {
    tasksApi
      .listTasks()
      .then(setTasks)
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false));
  }, []);

  async function handleSubmit(payload: TaskPayload) {
    setError("");
    setIsSubmitting(true);

    try {
      if (editingTask) {
        const updated = await tasksApi.updateTask(editingTask.id, payload);
        setTasks((currentTasks) => currentTasks.map((task) => (task.id === updated.id ? updated : task)));
        setEditingTask(null);
      } else {
        const created = await tasksApi.createTask(payload);
        setTasks((currentTasks) => [created, ...currentTasks]);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleToggle(task: Task) {
    setError("");

    try {
      const updated = await tasksApi.updateTask(task.id, {
        isCompleted: !task.isCompleted
      });
      setTasks((currentTasks) => currentTasks.map((item) => (item.id === updated.id ? updated : item)));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  async function handleDelete(task: Task) {
    setError("");

    try {
      await tasksApi.deleteTask(task.id);
      setTasks((currentTasks) => currentTasks.filter((item) => item.id !== task.id));
      if (editingTask?.id === task.id) {
        setEditingTask(null);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <Layout>
      <main className="tasks-page">
        <section className="page-head">
          <div>
            <h2>Panel de tareas</h2>
            <p>Administra tus pendientes con operaciones protegidas por sesion.</p>
          </div>
        </section>

        <section className="summary-bar">
          <div>
            <ClipboardList size={22} />
            <span>Total</span>
            <strong>{tasks.length}</strong>
          </div>
          <div>
            <CheckCircle2 size={22} />
            <span>Completadas</span>
            <strong>{completedCount}</strong>
          </div>
          <div>
            <Clock3 size={22} />
            <span>Pendientes</span>
            <strong>{tasks.length - completedCount}</strong>
          </div>
        </section>

        <section className="workspace-grid">
          <aside className="task-editor">
            <div className="section-heading">
              <h2>{editingTask ? "Editar tarea" : "Nueva tarea"}</h2>
              <PlusCircle size={22} />
            </div>
            <TaskForm
              task={editingTask}
              isSubmitting={isSubmitting}
              onSubmit={handleSubmit}
              onCancelEdit={() => setEditingTask(null)}
            />
          </aside>

          <section className="task-panel">
            <div className="section-heading">
              <h2>Tareas</h2>
              {isLoading && <span>Cargando...</span>}
            </div>
            {error && <p className="error-message">{error}</p>}
            {!isLoading && (
              <TaskList tasks={tasks} onToggle={handleToggle} onEdit={setEditingTask} onDelete={handleDelete} />
            )}
          </section>
        </section>
      </main>
    </Layout>
  );
}
