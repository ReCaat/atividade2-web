import { Link } from 'react-router-dom';
function Navbar() {
  return (
    <nav>
      <Link to="/" style={{ color: '#c4a747', textDecoration: 'none', fontWeight: 'bold' }}>Poções e Soluções</Link>
      <Link to="/admin" style={{ color: '#e0e0e0', textDecoration: 'none' }}>Administração</Link>
    </nav>
  );
}

export default Navbar;