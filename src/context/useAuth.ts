import { createContext, useContext } from 'react';

export type UserRole = 'mahasiswa' | 'dosen' | 'staf' | 'asisten';

export interface AuthUser {
  role: UserRole;
  name: string;
  identifier: string;
  unit?: string;
}

export interface AuthContextValue {
  user: AuthUser | null;
  login: (user: AuthUser) => void;
  logout: () => void;
  canManageStatus: boolean;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider');
  }
  return ctx;
}
