
import { Link } from "react-router";

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          OpenBoard
        </Link>

        <nav className="menu">
          <Link to="/">Início</Link>
          <Link to="/publicar">Publicar vaga</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
