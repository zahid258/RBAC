"use client";

import { createContext, useContext, useEffect, useState } from "react";
import api from "@/lib/api/client";

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  status: boolean;
  roles: string[];
  permissions: string[];
};

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  hasPermission: (permission: string) => boolean;
  hasAnyPermission: (perms: string[]) => boolean;
  hasRole: (role: string) => boolean;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .get("/auth/me")
      .then((res) => {
        setUser(res.data.data ?? res.data);
      })
      .catch(() => {
        localStorage.removeItem("auth_token");
        document.cookie = "auth_token=; Max-Age=0; path=/";
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      const token = res.data.token;
      if (typeof window !== "undefined") {
        localStorage.setItem("auth_token", token);
        document.cookie = `auth_token=${token}; path=/`;
      }
      setUser(res.data.user.data ?? res.data.user);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // ignore
    } finally {
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth_token");
        document.cookie = "auth_token=; Max-Age=0; path=/";
      }
      setUser(null);
    }
  };

  const hasPermission = (permission: string) =>
    !!user?.permissions?.includes(permission);

  const hasAnyPermission = (perms: string[]) =>
    !!user?.permissions?.some((p) => perms.includes(p));

  const hasRole = (role: string) => !!user?.roles?.includes(role);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, logout, hasPermission, hasAnyPermission, hasRole }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}