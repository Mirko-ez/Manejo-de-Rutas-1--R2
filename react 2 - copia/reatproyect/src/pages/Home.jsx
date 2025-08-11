import TaskCard from "../components/TaskCard";
import { Link } from "react-router-dom";

export default function Home({ tasks, deleteTask }) {
  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3">Lista de Tareas</h1>
        <Link to="/create" className="btn btn-primary">➕ Nueva tarea</Link>
      </div>

      <div className="row">
        {tasks.length === 0 ? (
          <div className="col-12">
            <div className="alert alert-info">No hay tareas. Crea una nueva.</div>
          </div>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="col-sm-6 col-md-4 mb-3">
              <TaskCard task={task} deleteTask={deleteTask} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
