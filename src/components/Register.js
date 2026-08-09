import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    try {
      register({ name, email, password });
      navigate('/portfolio', { replace: true });
    } catch (caughtError) {
      setError(caughtError.message);
    }
  };

  return (
    <section className="auth-layout">
      <div className="auth-copy panel">
        <p className="eyebrow">Registro</p>
        <h1>Crea tu perfil y deja lista la galería de proyectos personales.</h1>
        <p>
          El acceso registrado activa la vista protegida donde aparecen proyectos, gráficas, videos, código y más.
        </p>
      </div>

      <form className="auth-card panel" onSubmit={handleSubmit}>
        <h2>Crear cuenta</h2>
        <label>
          Nombre completo
          <input type="text" value={name} onChange={(event) => setName(event.target.value)} required />
        </label>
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
          Registrarme
        </button>
        <p className="form-switch">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </form>
    </section>
  );
}

export default Register;
