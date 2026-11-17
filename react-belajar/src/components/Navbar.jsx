import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <Link to="/" className="logo">Hilmy Zaky.</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/journey">Journey</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;