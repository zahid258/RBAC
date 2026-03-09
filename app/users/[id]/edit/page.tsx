"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthGuard } from "@/components/layout/AuthGuard";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { UserForm, UserFormValues } from "@/components/forms/UserForm";
import { fetchUser, updateUser } from "@/lib/api/users";
import { useAuth } from "@/lib/auth/AuthContext";

export default function EditUserPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { hasPermission } = useAuth();
  const [loading, setLoading] = useState(true);
  const [initial, setInitial] = useState<any | null>(null);

  useEffect(() => {
    if (!hasPermission("user.update")) {
      toast.error("You do not have permission to edit users.");
      router.replace("/users");
      return;
    }

    fetchUser(id)
      .then((user) => setInitial(user))
      .catch(() => toast.error("Failed to load user"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (values: UserFormValues) => {
    if (!hasPermission("user.update")) {
      toast.error("You do not have permission to edit users.");
      return;
    }
    try {
      await updateUser(id, values);
      toast.success("User updated");
      router.push("/users");
    } catch (e: any) {
      const message = e?.response?.data?.message ?? "Failed to update user";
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
            <h1 className="text-2xl font-semibold mb-4">Edit User</h1>
            {loading || !initial ? (
              <div className="flex items-center justify-center py-10">
                <div className="h-8 w-8 border-b-2 border-primary rounded-full animate-spin" />
              </div>
            ) : (
              <UserForm
                defaultValues={initial}
                submitLabel="Update"
                onSubmit={handleSubmit}
                showPassword={false}
              />
            )}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}

