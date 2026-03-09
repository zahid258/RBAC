"use client";

import Link from "next/link";
import { AuthGuard } from "@/components/layout/AuthGuard";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";

export default function DashboardPage() {
  return (
    <AuthGuard>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col bg-slate-50">
          <Header />
          <main className="p-6 space-y-6">
            <section>
              <h2 className="text-xl font-semibold text-slate-900 mb-1">
                Welcome back
              </h2>
              <p className="text-sm text-slate-600">
                Use the sidebar to navigate between dashboard sections and manage users.
              </p>
            </section>

            <section className="grid gap-4 md:grid-cols-3">
              <Link
                href="/users"
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-primary/60 hover:bg-primary/5"
              >
                <h3 className="text-sm font-medium text-slate-700 mb-1">
                  User Management
                </h3>
                <p className="text-xs text-slate-500">
                  View and manage admin users, their roles, and account status.
                </p>
              </Link>
            </section>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}

