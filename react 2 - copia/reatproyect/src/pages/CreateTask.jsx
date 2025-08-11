import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateTask({ addTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newTask = {
      title: title.trim(),
      description: description.trim(),
      completed,
      createdAt: new Date().toISOString().split("T")[0] // YYYY-MM-DD
    };

    addTask(newTask);
    navigate("/");
  };

  return (
    <div className="container py-4">
      <h2>Crear nueva tarea</h2>
      <form onSubmit={handleSubmit} className="mt-3">
        <div className="mb-3">
          <label className="form-label">Título</label>
          <input value={title} onChange={e => setTitle(e.target.value)} className="form-control" required />
        </div>

        <div className="mb-3">
          <label className="form-label">Descripción</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} className="form-control" rows="4" required />
        </div>

        <div className="form-check mb-3">
          <input id="completed" className="form-check-input" type="checkbox" checked={completed} onChange={e => setCompleted(e.target.checked)} />
          <label htmlFor="completed" className="form-check-label">Marcar como completa</label>
        </div>

        <button type="submit" className="btn btn-success">Guardar</button>
      </form>
    </div>
  );
}
