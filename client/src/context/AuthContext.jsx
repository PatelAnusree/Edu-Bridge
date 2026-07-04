import React, { createContext, useState, useCallback, useEffect, useMemo } from 'react';
import axios from 'axios';

const AuthContext = createContext();

// Read token once at module load — survives re-renders and tab switches
const getStoredToken = () => localStorage.getItem('token');

export const AuthProvider = ({ children }) => {
  // Initialise token synchronously from localStorage so isAuthenticated is
  // true immediately on mount — no flicker, no redirect on tab switch.
  const [token, setToken] = useState(getStoredToken);

  // User profile — restored async via /auth/me
  const [user, setUser] = useState(null);

  // True once the /auth/me check (or the "no token" short-circuit) finishes.
  // ProtectedRoute waits for this before deciding to redirect.
  const [authInitialized, setAuthInitialized] = useState(false);

  const [loading, setLoading] = useState(false);

  // Stable axios instance — never recreated, token injected via interceptor
  const apiClient = useMemo(() => {
    const instance = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5050/api',
    });
    instance.interceptors.request.use((config) => {
      const t = getStoredToken();
      if (t) config.headers.Authorization = `Bearer ${t}`;
      return config;
    });
    return instance;
  }, []);

  // On mount: if a token exists, fetch the user profile to hydrate state.
  // If the token is expired/invalid the server returns 401 → clear it.
  useEffect(() => {
    const restoreSession = async () => {
      const storedToken = getStoredToken();

      if (!storedToken) {
        setAuthInitialized(true);
        return;
      }

      try {
        const { data } = await apiClient.get('/auth/me');
        if (data.success) {
          setUser(data.user);
          // token state is already correct (set from localStorage above)
        } else {
          // Server said the token is bad
          localStorage.removeItem('token');
          setToken(null);
          setUser(null);
        }
      } catch {
        // 401 / network error — treat as logged out
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
      } finally {
        setAuthInitialized(true);
      }
    };

    restoreSession();
  }, [apiClient]); // apiClient is stable, this runs exactly once

  const login = useCallback(async (email, password) => {
    setLoading(true);
    try {
      const { data } = await apiClient.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data.user);
      return data;
    } catch (err) {
      throw err.response?.data || err;
    } finally {
      setLoading(false);
    }
  }, [apiClient]);

  const register = useCallback(async (userData) => {
    setLoading(true);
    try {
      const { data } = await apiClient.post('/auth/register', userData);
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data.user);
      return data;
    } catch (err) {
      throw err.response?.data || err;
    } finally {
      setLoading(false);
    }
  }, [apiClient]);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(() => ({
    user,
    token,
    loading,
    authInitialized,
    // Derived from token state — true as soon as token is in localStorage
    isAuthenticated: !!token,
    login,
    register,
    logout,
    apiClient,
  }), [user, token, loading, authInitialized, login, register, logout, apiClient]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
