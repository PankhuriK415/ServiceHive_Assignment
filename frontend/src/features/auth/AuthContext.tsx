import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../../services/api';
import { IUser, IAuthContextType, UserRole } from '../../types';

const AuthContext = createContext<IAuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const bootstrapAuth = async () => {
      try {
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');
        
        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
          
          // Verify session integrity with backend
          const response = await api.get('/auth/me');
          if (response.data && response.data.success) {
            const freshUser = response.data.data.user;
            setUser(freshUser);
            localStorage.setItem('user', JSON.stringify(freshUser));
          }
        }
      } catch (err: any) {
        console.error('Session bootstrap failed, user session expired:', err);
        logout();
      } finally {
        setLoading(false);
      }
    };

    bootstrapAuth();
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post('/auth/login', { email, password });
      const { user: freshUser, token: freshToken } = response.data.data;
      
      setUser(freshUser);
      setToken(freshToken);
      
      localStorage.setItem('token', freshToken);
      localStorage.setItem('user', JSON.stringify(freshUser));
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Login failed, check your network connection';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string, role: UserRole): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post('/auth/register', { name, email, password, role });
      const { user: freshUser, token: freshToken } = response.data.data;
      
      setUser(freshUser);
      setToken(freshToken);
      
      localStorage.setItem('token', freshToken);
      localStorage.setItem('user', JSON.stringify(freshUser));
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Registration failed, email might be registered';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  const logout = (): void => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        login,
        register,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): IAuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
};
