import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold">
          <span className="text-warning">CINÉ</span>+
        </Link>

        <div className="navbar-nav flex-row gap-3">
          <Link to="/" className="nav-link">Accueil</Link>
          <Link to="/films" className="nav-link">Films</Link>
          <Link to="/ajouter" className="nav-link">Ajouter</Link>
          <Link to="/favoris" className="nav-link">Favoris</Link>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;
