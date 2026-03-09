"use client";

import Link from "next/link";
import { UserListItem } from "@/lib/api/users";
import { useAuth } from "@/lib/auth/AuthContext";

type Props = {
  users: UserListItem[];
  page: number;
  lastPage: number;
  onPageChange: (page: number) => void;
  onDelete: (id: string) => void;
};

export function UserTable({ users, page, lastPage, onPageChange, onDelete }: Props) {
  const { hasPermission } = useAuth();
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-800">User list</h2>
        <span className="text-xs text-slate-500">{users.length} records</span>
      </div>
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50/80">
          <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase tracking-wide">
            <th className="px-4 py-2 text-left font-medium">Name</th>
            <th className="px-4 py-2 text-left font-medium">Email</th>
            <th className="px-4 py-2 text-left font-medium">Role</th>
            <th className="px-4 py-2 text-left font-medium">Status</th>
            <th className="px-4 py-2 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-slate-50/60">
              <td className="px-4 py-2">
                <div className="flex flex-col">
                  <span className="font-medium text-slate-800">{user.name}</span>
                  <span className="text-xs text-slate-500">{user.email}</span>
                </div>
              </td>
              <td className="px-4 py-2 align-top hidden md:table-cell">{user.email}</td>
              <td className="px-4 py-2 align-top">
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                  {user.roles[0] ?? "Unassigned"}
                </span>
              </td>
              <td className="px-4 py-2 align-top">
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    user.status
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                      : "bg-rose-50 text-rose-700 border border-rose-100"
                  }`}
                >
                  <span className="mr-1 h-1.5 w-1.5 rounded-full bg-current" />
                  {user.status ? "Active" : "Inactive"}
                </span>
              </td>
              <td className="px-4 py-2 text-right align-top space-x-2">
                {hasPermission("user.update") && (
                  <Link
                    href={`/users/${user.id}/edit`}
                    className="inline-flex items-center text-xs px-3 py-1.5 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white transition-colors"
                  >
                    Edit
                  </Link>
                )}
                {hasPermission("user.delete") && (
                  <button
                    onClick={() => onDelete(String(user.id))}
                    className="inline-flex items-center text-xs px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-100 transition-colors"
                  >
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td colSpan={5} className="px-4 py-6 text-center text-sm text-slate-500">
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50/80">
        <div className="text-xs text-slate-600">
          Page {page} of {lastPage}
        </div>
        <div className="inline-flex items-center gap-2">
          <button
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="px-3 py-1.5 text-xs rounded-md border border-slate-300 text-slate-700 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100"
          >
            Previous
          </button>
          <button
            disabled={page >= lastPage}
            onClick={() => onPageChange(page + 1)}
            className="px-3 py-1.5 text-xs rounded-md border border-slate-300 text-slate-700 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}


