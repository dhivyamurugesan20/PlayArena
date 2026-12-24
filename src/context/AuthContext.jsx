import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { DEMO_ACCOUNTS } from '../data/mockData';
import { authService } from '../services/authService';
import { USE_MOCK_DATA } from '../services/api';
import { STORAGE_KEYS } from '../utils/constants';

export const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEYS.TOKEN));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }, [user]);

  const persistSession = useCallback((nextUser, nextToken) => {
    setUser(nextUser);
    setToken(nextToken);
    if (nextToken) {
      localStorage.setItem(STORAGE_KEYS.TOKEN, nextToken);
    } else {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
    }
  }, []);

  const login = useCallback(
    async ({ email, password, rememberMe }) => {
      setLoading(true);
      try {
        if (rememberMe) {
          localStorage.setItem(STORAGE_KEYS.REMEMBER, email);
        } else {
          localStorage.removeItem(STORAGE_KEYS.REMEMBER);
        }

        if (!USE_MOCK_DATA) {
          const response = await authService.login({ email, password });
          persistSession(response.user, response.token);
          return response.user;
        }

        await new Promise((resolve) => setTimeout(resolve, 450));
        const normalized = email.trim().toLowerCase();
        const found = DEMO_ACCOUNTS.find(
          (account) => account.email.toLowerCase() === normalized
        );

        if (!found || found.password !== password) {
          throw new Error('Invalid email or password. Try one of the preview accounts below.');
        }

        const { password: _removed, ...safeUser } = found;
        const previewToken = `preview.jwt.${btoa(safeUser.id)}.token`;
        persistSession(safeUser, previewToken);
        return safeUser;
      } finally {
        setLoading(false);
      }
    },
    [persistSession]
  );

  const register = useCallback(
    async (payload) => {
      setLoading(true);
      try {
        if (!USE_MOCK_DATA) {
          const response = await authService.register(payload);
          persistSession(response.user, response.token);
          return response.user;
        }

        await new Promise((resolve) => setTimeout(resolve, 500));
        if (payload.role === 'ADMIN') {
          throw new Error('Administrator accounts cannot be created publicly.');
        }

        const newUser = {
          id: `usr-${Date.now()}`,
          name: payload.name.trim(),
          email: payload.email.trim().toLowerCase(),
          phone: payload.phone.trim(),
          role: payload.role === 'OWNER' ? 'OWNER' : 'PLAYER',
          city: 'Chennai',
          status: 'ACTIVE',
          joinedAt: new Date().toISOString().split('T')[0],
          bio: '',
        };
        const previewToken = `preview.jwt.${btoa(newUser.id)}.token`;
        persistSession(newUser, previewToken);
        return newUser;
      } finally {
        setLoading(false);
      }
    },
    [persistSession]
  );

  const updateUserProfile = useCallback(
    (updates) => {
      setUser((prev) => (prev ? { ...prev, ...updates } : prev));
    },
    []
  );

  const logout = useCallback(() => {
    persistSession(null, null);
  }, [persistSession]);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(user && token),
      login,
      register,
      logout,
      updateUserProfile,
    }),
    [user, token, loading, login, register, logout, updateUserProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
