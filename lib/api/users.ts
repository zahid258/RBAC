import api from "./client";

export type UserListItem = {
  id: number;
  name: string;
  email: string;
  status: boolean;
  roles: string[];
};

export type UserPayload = {
  name: string;
  email: string;
  password?: string;
  role: string;
  status: boolean;
};

export async function fetchUsers(page = 1, perPage = 10) {
  const res = await api.get("/users", { params: { page, per_page: perPage } });
  return res.data as {
    data: UserListItem[];
    meta: { current_page: number; last_page: number; per_page: number; total: number };
  };
}

export async function fetchUser(id: string) {
  const res = await api.get(`/users/${id}`);
  return res.data.data as UserListItem;
}

export async function createUser(payload: UserPayload) {
  const res = await api.post("/users", payload);
  return res.data.data as UserListItem;
}

export async function updateUser(id: string, payload: UserPayload) {
  const res = await api.put(`/users/${id}`, payload);
  return res.data.data as UserListItem;
}

export async function deleteUser(id: string) {
  await api.delete(`/users/${id}`);
}

