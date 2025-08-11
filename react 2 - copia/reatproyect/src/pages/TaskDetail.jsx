import { useParams, Link, useNavigate } from "react-router-dom";

export default function TaskDetail({ tasks, deleteTask }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find(t => String(t.id) === id);

  if (!task) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">Tarea no encontrada</div>
        <Link to="/" className="btn btn-secondary">Volver</Link>
      </div>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    navigate("/");
  };

  return (
    <div className="container py-4">
      <h2>{task.title}</h2>
      <p className="lead">{task.description}</p>
      <ul className="list-group mb-3">
        <li className="list-group-item"><strong>Fecha de creación:</strong> {task.createdAt}</li>
        <li className="list-group-item"><strong>Estado:</strong> {task.completed ? "✅ Completa" : "⏳ Incompleta"}</li>
      </ul>
      <div className="d-flex gap-2">
        <Link to={`/edit/${task.id}`} className="btn btn-warning">Editar</Link>
        <button className="btn btn-danger" onClick={handleDelete}>Eliminar</button>
        <Link to="/" className="btn btn-secondary">Volver</Link>
      </div>
    </div>
  );
}
