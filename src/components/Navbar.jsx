import { useState } from 'react';
import { NavLink } from 'react-router-dom';

// Props: cartCount (number). Estado interno: isOpen (menú hamburguesa en móvil).
export default function Navbar({ cartCount = 0 }) {
  const [isOpen, setIsOpen] = useState(false);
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
                <span className="badge bg-warning text-dark" data-testid="cart-badge">
                  {cartCount}
                </span>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
