import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../api/services';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('shopflow_user');
    const token = localStorage.getItem('shopflow_token');
    if (token && stored) {
      setUser(JSON.parse(stored));
      authApi
        .getMe()
        .then(({ data }) => {
          setUser(data.user);
          localStorage.setItem('shopflow_user', JSON.stringify(data.user));
        })
        .catch(() => {
          localStorage.removeItem('shopflow_token');
          localStorage.removeItem('shopflow_user');
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (email, password) => {
    const { data } = await authApi.login({ email, password });
    localStorage.setItem('shopflow_token', data.token);
    localStorage.setItem('shopflow_user', JSON.stringify(data.user));
    setUser(data.user);
  }, []);

  const register = useCallback(async (payload) => {
    const { data } = await authApi.register(payload);
    localStorage.setItem('shopflow_token', data.token);
    localStorage.setItem('shopflow_user', JSON.stringify(data.user));
    setUser(data.user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('shopflow_token');
    localStorage.removeItem('shopflow_user');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
