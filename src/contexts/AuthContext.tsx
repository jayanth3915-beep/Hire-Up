import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { User, UserRole } from '@/types';
import { mockUser, mockAdminUser } from '@/data/mockData';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  loginWithGoogle: (name: string, email: string, role?: UserRole) => Promise<void>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('hireup_token');
    const savedUser = localStorage.getItem('hireup_user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = useCallback(async (email: string, _password: string) => {
    // Mock login - in production, call your API
    const isAdmin = email === 'admin@hireup.com';
    const loggedInUser = isAdmin ? { ...mockAdminUser } : { ...mockUser, email };
    const mockToken = 'mock_jwt_token_' + Date.now();

    setUser(loggedInUser);
    setToken(mockToken);
    localStorage.setItem('hireup_token', mockToken);
    localStorage.setItem('hireup_user', JSON.stringify(loggedInUser));
  }, []);

  const register = useCallback(async (name: string, email: string, _password: string, role: UserRole) => {
    const newUser: User = {
      _id: 'u_' + Date.now(),
      name,
      email,
      role,
      skills: [],
      education: [],
      experience: [],
      createdAt: new Date().toISOString(),
    };
    const mockToken = 'mock_jwt_token_' + Date.now();

    setUser(newUser);
    setToken(mockToken);
    localStorage.setItem('hireup_token', mockToken);
    localStorage.setItem('hireup_user', JSON.stringify(newUser));
  }, []);

  const loginWithGoogle = useCallback(async (name: string, email: string, role: UserRole = 'student') => {
    const isAdmin = email === 'admin@hireup.com';
    const googleUser: User = isAdmin
      ? { ...mockAdminUser, name, email }
      : {
          ...mockUser,
          _id: 'g_' + Date.now(),
          name,
          email,
          role,
          createdAt: new Date().toISOString(),
        };

    const mockToken = 'google_jwt_token_' + Date.now();
    setUser(googleUser);
    setToken(mockToken);
    localStorage.setItem('hireup_token', mockToken);
    localStorage.setItem('hireup_user', JSON.stringify(googleUser));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('hireup_token');
    localStorage.removeItem('hireup_user');
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      localStorage.setItem('hireup_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      token,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin',
      login,
      register,
      loginWithGoogle,
      logout,
      updateUser,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
