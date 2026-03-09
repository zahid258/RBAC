"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth/AuthContext";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

type LoginValues = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const { login, loading } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<LoginValues>({
    resolver: zodResolver(schema)
  });

  const onSubmit = async (values: LoginValues) => {
    try {
      await login(values.email, values.password);
      toast.success("Logged in successfully");
      router.replace("/dashboard");
    } catch (e: any) {
      const message = e?.response?.data?.message ?? "Invalid credentials";
      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center text-slate-100">
          <h1 className="text-3xl font-semibold tracking-tight">RBAC Admin</h1>
          <p className="text-sm text-slate-400 mt-1">
            Secure role & permission based admin panel
          </p>
        </div>
        <div className="bg-slate-900/60 border border-slate-700 rounded-2xl p-6 shadow-xl backdrop-blur">
          <h2 className="text-xl font-semibold text-slate-50 mb-1">Sign in</h2>
          <p className="text-xs text-slate-400 mb-4">
            Use your admin credentials to access the dashboard.
          </p>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-medium mb-1 text-slate-300">
                Email
              </label>
              <input
                type="email"
                {...register("email")}
                className="w-full border border-slate-700 bg-slate-900/40 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium mb-1 text-slate-300">
                Password
              </label>
              <input
                type="password"
                {...register("password")}
                className="w-full border border-slate-700 bg-slate-900/40 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="text-xs text-red-400 mt-1">{errors.password.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={isSubmitting || loading}
              className="w-full px-4 py-2.5 rounded-lg bg-primary text-white text-sm font-medium disabled:opacity-60 shadow hover:shadow-md transition-shadow"
            >
              {isSubmitting || loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

