'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { API_URL, AUTH_STORAGE_KEY as STORAGE_KEY } from 'constants/app';
import { setApiKey, setUnauthorizedHandler } from 'services/api';

export interface User {
  id: number;
  name: string;
  email: string;
  api_key: string;
  is_admin: boolean;
  locale?: 'en' | 'es';
}

interface AuthContextType {
  user: User | null;
  apiKey: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  // Resolves true when the new account is signed in straight away (no verification)
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  clearError: () => void;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const userData = JSON.parse(stored);
        setUser(userData);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setError(null);
    // Don't set global isLoading - it causes the LoginPage to remount and lose state

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.status === 404) {
        throw new Error('Invalid email or password');
      }

      if (response.status === 400) {
        throw new Error('Please enter email and password');
      }

      if (response.status === 403) {
        const data = await response.json();
        throw new Error(data.error || 'Your account is pending verification');
      }

      if (!response.ok) {
        throw new Error('Login failed. Please try again.');
      }

      const userData: User = await response.json();
      setUser(userData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      throw err;
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setError(null);
    // Don't set global isLoading - it causes the LoginPage to remount and lose state

    try {
      const response = await fetch(`${API_URL}/api/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      if (response.status === 409) {
        throw new Error('An account with this email already exists');
      }

      if (response.status === 400) {
        throw new Error('Please fill in all fields');
      }

      if (!response.ok) {
        throw new Error('Registration failed. Please try again.');
      }

      // A verified account comes back with its key; one waiting for an admin doesn't
      const userData: User = await response.json();
      if (!userData.api_key) return false;

      setUser(userData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Registration failed';
      setError(message);
      throw err;
    }
  };

  const logout = useCallback(() => {
    // Call backend logout if user is authenticated
    if (user?.api_key) {
      fetch(`${API_URL}/api/auth/logout`, {
        method: 'POST',
        headers: {
          'X-Auth': user.api_key,
        },
      }).catch(() => {
        // Ignore logout errors
      });
    }

    setUser(null);
    setApiKey(null);
    localStorage.removeItem(STORAGE_KEY);
  }, [user?.api_key]);

  // Keep the API client in sync with the signed-in user, and sign out on any 401
  useEffect(() => {
    setApiKey(user?.api_key || null);
  }, [user?.api_key]);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
      setApiKey(null);
      localStorage.removeItem(STORAGE_KEY);
    });
    return () => setUnauthorizedHandler(null);
  }, []);

  const clearError = () => {
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        apiKey: user?.api_key || null,
        isAuthenticated: !!user,
        isAdmin: user?.is_admin || false,
        isLoading,
        login,
        register,
        logout,
        clearError,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

