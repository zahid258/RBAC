"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { AuthGuard } from "@/components/layout/AuthGuard";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { UserTable } from "@/components/tables/UserTable";
import { deleteUser, fetchUsers, UserListItem } from "@/lib/api/users";
import { useAuth } from "@/lib/auth/AuthContext";

export default function UsersPage() {
  const { hasPermission } = useAuth();
  const [users, setUsers] = useState<UserListItem[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const load = async (p: number) => {
    setLoading(true);
    try {
      const res = await fetchUsers(p, 10);
      setUsers(res.data);
      setPage(res.meta.current_page);
      setLastPage(res.meta.last_page);
    } catch (e: any) {
      const message = e?.response?.data?.message ?? "Failed to load users";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(1);
  }, []);

  const handleDelete = async (id: string) => {
    if (!hasPermission("user.delete")) {
      toast.error("You do not have permission to delete users.");
      return;
    }

    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await deleteUser(id);
      toast.success("User deleted");
      load(page);
    } catch (e: any) {
      const message = e?.response?.data?.message ?? "Failed to delete user";
      toast.error(message);
    }
  };

  return (
    <AuthGuard>
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="p-6 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h1 className="text-xl font-semibold text-slate-900">Users</h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  Manage admin users, roles, and account status.
                </p>
              </div>
              {hasPermission("user.create") && (
                <Link
                  href="/users/create"
                  className="inline-flex items-center px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium shadow-sm hover:shadow transition-shadow"
                >
                  Create User
                </Link>
              )}
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-10">
                <div className="h-8 w-8 border-b-2 border-primary rounded-full animate-spin" />
              </div>
            ) : (
              <UserTable
                users={users}
                page={page}
                lastPage={lastPage}
                onPageChange={load}
                onDelete={handleDelete}
              />
            )}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}

