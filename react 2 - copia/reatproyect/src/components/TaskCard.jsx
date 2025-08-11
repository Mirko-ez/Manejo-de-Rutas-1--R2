import { Link } from "react-router-dom";

export default function TaskCard({ task, deleteTask }) {
  return (
    <div className={`card h-100 ${task.completed ? "border-success" : ""}`}>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{task.title}</h5>
        <p className="card-text" style={{ flex: 1 }}>{task.description}</p>
        <div className="mt-3 d-flex justify-content-between align-items-center">
          <small className="text-muted">{task.createdAt}</small>
          <div className="d-flex gap-2">
            <Link to={`/edit/${task.id}`} className="btn btn-sm btn-outline-warning">
              Editar
            </Link>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => deleteTask(task.id)}
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
