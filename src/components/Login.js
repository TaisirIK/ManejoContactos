import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/portfolio';

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    try {
      login({ email, password });
      navigate(from, { replace: true });
    } catch (caughtError) {
      setError(caughtError.message);
    }
  };

  return (
    <section className="auth-layout">
      <div className="auth-copy panel">
        <p className="eyebrow">Acceso</p>
        <h1>Inicia sesión para explorar tus proyectos y evidencias.</h1>
        <p>
          El portafolio usa autenticación local para que puedas probar el flujo de entrada sin depender de un backend.
        </p>
      </div>

      <form className="auth-card panel" onSubmit={handleSubmit}>
        <h2>Iniciar sesión</h2>
        <label>
          Correo electrónico
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label>
          Contraseña
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </label>
        {error ? <p className="form-error">{error}</p> : null}
        <button type="submit" className="primary-button">
          Entrar
        </button>
        <p className="form-switch">
          ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
        </p>
      </form>
    </section>
  );
}

export default Login;
