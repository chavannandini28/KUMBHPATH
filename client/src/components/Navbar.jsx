import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-4">
      <h3 className="fw-bold">KumbhPath</h3>

      <div className="ms-auto">
        <Link to="/" className="btn btn-light">
          Home
        </Link>

        <Link to="/emergency" className="btn btn-light">
          Emergency
        </Link>

        <Link to="/food" className="btn btn-light">
          Food
        </Link>

        <Link to="/travel" className="btn btn-light">
          Travel
        </Link>

        <Link to="/login" className="btn btn-warning">
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;