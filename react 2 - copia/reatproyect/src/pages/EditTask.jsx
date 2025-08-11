import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

export default function EditTask({ tasks, updateTask }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find(t => String(t.id) === id);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setCompleted(task.completed);
    }
  }, [task]);

  if (!task) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">Tarea no encontrada</div>
        <Link to="/" className="btn btn-secondary">Volver</Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    updateTask(task.id, { title, description, completed });
    navigate(`/task/${task.id}`);
  };

  return (
    <div className="container py-4">
      <h2>Editar tarea</h2>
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

        <button type="submit" className="btn btn-success">Guardar cambios</button>
        <Link to={`/task/${task.id}`} className="btn btn-secondary ms-2">Cancelar</Link>
      </form>
    </div>
  );
}
