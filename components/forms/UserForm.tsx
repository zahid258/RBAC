"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Role, fetchRoles } from "@/lib/api/roles";

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  // allow empty string (no change) while still enforcing min length when provided
  password: z
    .union([z.string().min(8), z.literal("")])
    .optional()
    .transform((val) => (val === "" ? undefined : val)),
  role: z.string().min(1),
  status: z.boolean()
});

export type UserFormValues = z.infer<typeof schema>;

type Props = {
  defaultValues?: Partial<UserFormValues>;
  onSubmit: (values: UserFormValues) => Promise<void>;
  submitLabel: string;
  showPassword?: boolean;
};

export function UserForm({ defaultValues, onSubmit, submitLabel, showPassword = true }: Props) {
  const [roles, setRoles] = useState<Role[]>([]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<UserFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: defaultValues?.name ?? "",
      email: defaultValues?.email ?? "",
      password: "",
      role: defaultValues?.role ?? "",
      status: defaultValues?.status ?? true
    }
  });

  useEffect(() => {
    fetchRoles().then(setRoles).catch(() => setRoles([]));
  }, []);

  useEffect(() => {
    if (!defaultValues) return;

    reset({
      name: defaultValues.name ?? "",
      email: defaultValues.email ?? "",
      password: "",
      role: defaultValues?.roles?.[0] ?? "",
      status: defaultValues.status ?? true
    });
  }, [defaultValues, roles, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 bg-white rounded-xl border border-slate-200 shadow-sm max-w-xl p-6"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="block text-xs font-medium mb-1 text-slate-600">Name</label>
          <input
            type="text"
            {...register("name")}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/70 focus:border-transparent"
            placeholder="Enter full name"
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium mb-1 text-slate-600">Email</label>
          <input
            type="email"
            {...register("email")}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/70 focus:border-transparent"
            placeholder="user@example.com"
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
        </div>
      </div>

      {showPassword && (
        <div className="max-w-sm">
          <label className="block text-xs font-medium mb-1 text-slate-600">Password</label>
          <input
            type="password"
            {...register("password")}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/70 focus:border-transparent"
            placeholder="Min 8 characters"
          />
          {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 max-w-xl">
        <div>
          <label className="block text-xs font-medium mb-1 text-slate-600">Role</label>
          <select
            {...register("role")}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/70 focus:border-transparent"
          >
            <option value="">Select role</option>
            {roles.map((role) => (
              <option key={role.id} value={role.name}>
                {role.name}
              </option>
            ))}
          </select>
          {errors.role && <p className="text-xs text-red-500 mt-1">{errors.role.message}</p>}
        </div>

        <div className="flex items-center gap-3 mt-6">
          <label className="relative inline-flex cursor-pointer items-center">
            <input type="checkbox" {...register("status")} className="peer sr-only" />
            <div className="peer h-5 w-9 rounded-full bg-slate-300 after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all peer-checked:bg-emerald-500 peer-checked:after:translate-x-4" />
          </label>
          <span className="text-sm text-slate-700">Active</span>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center px-4 py-2.5 rounded-lg bg-primary text-white text-sm font-medium disabled:opacity-60 shadow-sm hover:shadow transition-shadow"
        >
          {isSubmitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

