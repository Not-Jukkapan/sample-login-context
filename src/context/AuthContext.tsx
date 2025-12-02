"use client";

import { ReactNode, createContext, useContext, useEffect, useState } from "react";
import { apiFetch } from "../lib/api";

type AuthContextValue = {
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const TOKEN_STORAGE_KEY = "next-token-demo";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (stored) {
      setToken(stored);
    }
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiFetch("/api/v1/user/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        const message = await extractErrorMessage(response);
        throw new Error(message || "Login failed");
      }

      const data = await response.json();
      const receivedToken =
        data?.token ||
        data?.accessToken ||
        data?.access_token ||
        data?.tokens?.access_token ||
        data?.tokens?.accessToken;

      if (!receivedToken) {
        throw new Error("No token returned from API");
      }

      localStorage.setItem(TOKEN_STORAGE_KEY, receivedToken);
      setToken(receivedToken);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed";
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

async function extractErrorMessage(response: Response) {
  try {
    const data = await response.json();
    return data?.message || data?.error || response.statusText;
  } catch {
    return response.statusText;
  }
}
