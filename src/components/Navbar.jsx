import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          🎬 Movie Explorer
        </Link>
        <div>
          <Link className="btn btn-outline-light me-2" to="/">
            Home
          </Link>
          <Link className="btn btn-warning" to="/favorites">
            ❤️ Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;