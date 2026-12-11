import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Badge } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

// Props: cartCount (number). Estado interno: isOpen (menú hamburguesa en móvil).
export default function Navbar({ cartCount = 0 }) {
  const [isOpen, setIsOpen] = useState(false);
  const auth = useAuth();
  const [error,setError]=useState('');
  const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark sticky-top pixel-navbar">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          Pixel & Play
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Abrir menú"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse${isOpen ? ' show' : ''}`}>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink className={linkClass} to="/" end>
                Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={linkClass} to="/contacto">
                Contacto
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={linkClass} to="/carrito">
                Carrito{' '}
                <Badge bg="warning" text="dark" data-testid="cart-badge">
                  {cartCount}
                </Badge>
              </NavLink>
            </li>
            <li className="nav-item"><NavLink className={linkClass} to="/admin">Administración</NavLink></li>
            {auth?.user && <li className="nav-item"><button className="btn btn-outline-light ms-md-2" onClick={async()=>{try{await auth.logout();setError('');}catch(e){setError(e.message);}}}>Cerrar sesión</button></li>}
          </ul>
          {error && <p role="alert" className="mb-0 text-white">{error}</p>}
        </div>
      </div>
    </nav>
  );
}
