import React, { useState, useEffect } from 'react';
import { AuthContext } from './useAuth';
import type { AuthUser } from './useAuth';

const AUTH_STORAGE_KEY = 'f4112_portal_auth_user_v1';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // abaikan error penyimpanan
    }
  }, [user]);

  const login = (nextUser: AuthUser) => setUser(nextUser);
  const logout = () => setUser(null);
  const canManageStatus = user?.role === 'staf' || user?.role === 'asisten';

  return (
    <AuthContext.Provider value={{ user, login, logout, canManageStatus }}>
      {children}
    </AuthContext.Provider>
  );
};
