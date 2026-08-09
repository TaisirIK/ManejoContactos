import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <Link to={user ? '/portfolio' : '/login'} className="brand">
        <span className="brand-mark">MP</span>
        <span>
          Mi Portafolio
          <small>Diseño, evidencia y métricas</small>
        </span>
      </Link>

      <nav className="nav-links" aria-label="Navegación principal">
        {user ? (
          <>
            <NavLink to="/portfolio" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Proyectos
            </NavLink>
            <button type="button" className="nav-button" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Iniciar sesión
            </NavLink>
            <NavLink to="/register" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Registrarte
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
