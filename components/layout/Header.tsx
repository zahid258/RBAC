"use client";

import { useAuth } from "@/lib/auth/AuthContext";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="w-full flex items-center justify-between border-b border-slate-200 bg-white/80 backdrop-blur px-6 py-3 shadow-sm">
      <div>
        <p className="text-xs uppercase tracking-wide text-slate-500">RBAC Admin</p>
        <h1 className="text-lg font-semibold text-slate-900">Dashboard</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end">
          <span className="text-sm font-medium text-slate-800">{user?.name}</span>
          <span className="text-xs text-slate-500">{user?.email}</span>
        </div>
        <button
          onClick={logout}
          className="px-3 py-1.5 rounded-md text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

