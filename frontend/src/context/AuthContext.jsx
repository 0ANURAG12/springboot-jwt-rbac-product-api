import { useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import { AuthContext } from './auth-context';

const getStoredUser = () => {
  const token = localStorage.getItem('token');
  if (!token) {
    return null;
  }

  try {
    const decoded = jwtDecode(token);
    if (decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem('token');
      return null;
    }

    return { token, role: decoded.role, sub: decoded.sub };
  } catch {
    localStorage.removeItem('token');
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);

  const login = (token, role) => {
    localStorage.setItem('token', token);
    const decoded = jwtDecode(token);
    setUser({ token, role, sub: decoded.sub });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
