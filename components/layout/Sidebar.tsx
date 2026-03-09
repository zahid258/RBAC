"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/users", label: "Users" }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 border-r border-slate-800 min-h-screen flex flex-col">
      <div className="px-5 py-4 border-b border-slate-800">
        <div className="text-lg font-semibold tracking-tight">Admin Panel</div>
        <p className="text-xs text-slate-400 mt-1">Role-based access control</p>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map((link) => {
          const active = pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                active
                  ? "bg-slate-800 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="px-5 py-3 border-t border-slate-800 text-xs text-slate-500">
        © {new Date().getFullYear()} RBAC Admin
      </div>
    </aside>
  );
}

