import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const USERS_STORAGE_KEY = 'mi-portafolio-users';
const SESSION_STORAGE_KEY = 'mi-portafolio-session';

function readStoredUsers() {
  try {
    const rawUsers = window.localStorage.getItem(USERS_STORAGE_KEY);
    return rawUsers ? JSON.parse(rawUsers) : [];
  } catch {
    return [];
  }
}

function readStoredSession() {
  try {
    const rawSession = window.localStorage.getItem(SESSION_STORAGE_KEY);
    return rawSession ? JSON.parse(rawSession) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUsers(readStoredUsers());
    setUser(readStoredSession());
  }, []);

  useEffect(() => {
    if (users.length > 0) {
      window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    }
  }, [users]);

  useEffect(() => {
    if (user) {
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }, [user]);

  const register = (payload) => {
    const normalizedEmail = payload.email.trim().toLowerCase();
    const exists = users.some((candidate) => candidate.email === normalizedEmail);

    if (exists) {
      throw new Error('Ya existe una cuenta con este correo.');
    }

    const nextUser = {
      name: payload.name.trim(),
      email: normalizedEmail,
      password: payload.password,
    };

    setUsers((currentUsers) => [...currentUsers, nextUser]);
    setUser({ name: nextUser.name, email: nextUser.email });

    return nextUser;
  };

  const login = (payload) => {
    const normalizedEmail = payload.email.trim().toLowerCase();
    const matchedUser = users.find(
      (candidate) => candidate.email === normalizedEmail && candidate.password === payload.password,
    );

    if (!matchedUser) {
      throw new Error('Credenciales inválidas.');
    }

    const sessionUser = { name: matchedUser.name, email: matchedUser.email };
    setUser(sessionUser);
    return sessionUser;
  };

  const logout = () => {
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      register,
      login,
      logout,
    }),
    [user, users],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider.');
  }

  return context;
}
