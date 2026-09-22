import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: { id: string; name: string; email: string } | null;
  token: string | null;
  profile: UserProfile | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
  saveProfile: (pData: Partial<UserProfile>) => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<{ id: string; name: string; email: string } | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('navasetu_token'));
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('navasetu_token');
      const storedUser = localStorage.getItem('navasetu_user');

      if (storedToken && storedUser) {
        setToken(storedToken);
        try {
          setUser(JSON.parse(storedUser));
          const { profile } = await api.getProfile();
          setProfile(profile);
        } catch (err) {
          console.warn('Session expired or unverified:', err);
          logout();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email: string, pass: string) => {
    const data = await api.login(email, pass);
    localStorage.setItem('navasetu_token', data.token);
    localStorage.setItem('navasetu_user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    try {
      const p = await api.getProfile();
      setProfile(p.profile);
    } catch {
      setProfile(null);
    }
  };

  const register = async (name: string, email: string, pass: string) => {
    const data = await api.register(name, email, pass);
    localStorage.setItem('navasetu_token', data.token);
    localStorage.setItem('navasetu_user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    setProfile(null);
  };

  const logout = () => {
    localStorage.removeItem('navasetu_token');
    localStorage.removeItem('navasetu_user');
    setToken(null);
    setUser(null);
    setProfile(null);
  };

  const saveProfile = async (pData: Partial<UserProfile>) => {
    const res = await api.saveProfile(pData);
    setProfile(res.profile);
  };

  const refreshProfile = async () => {
    if (token) {
      const res = await api.getProfile();
      setProfile(res.profile);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        profile,
        loading,
        login,
        register,
        logout,
        saveProfile,
        refreshProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
