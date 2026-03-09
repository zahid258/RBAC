"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthGuard } from "@/components/layout/AuthGuard";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { UserForm, UserFormValues } from "@/components/forms/UserForm";
import { createUser } from "@/lib/api/users";
import { useAuth } from "@/lib/auth/AuthContext";

export default function CreateUserPage() {
  const router = useRouter();
  const { hasPermission } = useAuth();

  const handleSubmit = async (values: UserFormValues) => {
    if (!hasPermission("user.create")) {
      toast.error("You do not have permission to create users.");
      return;
    }
    try {
      await createUser(values);
      toast.success("User created");
      router.push("/users");
    } catch (e: any) {
      const message = e?.response?.data?.message ?? "Failed to create user";
      toast.error(message);
    }
  };

  return (
    <AuthGuard>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="p-6 space-y-4">
            <h1 className="text-2xl font-semibold mb-4">Create User</h1>
            <UserForm submitLabel="Create" onSubmit={handleSubmit} />
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}

