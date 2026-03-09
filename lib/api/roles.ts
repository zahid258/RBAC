import api from "./client";

export type Role = {
  id: number;
  name: string;
};

export async function fetchRoles() {
  const res = await api.get("/roles");
  return res.data.data as Role[];
}

