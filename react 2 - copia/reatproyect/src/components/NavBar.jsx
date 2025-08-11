import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">TareasReact</Link>
        <div className="d-flex gap-2">
          <Link className="btn btn-outline-primary btn-sm" to="/">Inicio</Link>
          <Link className="btn btn-primary btn-sm" to="/create">Crear</Link>
        </div>
      </div>
    </nav>
  );
}
