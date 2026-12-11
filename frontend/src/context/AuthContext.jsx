import { createContext, useContext, useState } from 'react';
import httpClient from '../api/httpClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('blossom_user');
    return saved ? JSON.parse(saved) : null;
  });

  const saveSession = (authData) => {
    localStorage.setItem('blossom_token', authData.token);
    const profile = { email: authData.email, fullName: authData.fullName, role: authData.role };
    localStorage.setItem('blossom_user', JSON.stringify(profile));
    setUser(profile);
  };

  const login = async (email, password) => {
    const { data } = await httpClient.post('/auth/login', { email, password });
    saveSession(data);
    return data;
  };

  const register = async (fullName, email, password) => {
    const { data } = await httpClient.post('/auth/register', { fullName, email, password });
    saveSession(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('blossom_token');
    localStorage.removeItem('blossom_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
