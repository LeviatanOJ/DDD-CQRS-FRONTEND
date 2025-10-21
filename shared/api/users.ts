// shared/api/users.ts
import { api } from "./client";

export interface GetAllParams {
  text?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}

export const getAllUsers = async (
  params: GetAllParams = {
    text: "",
    status: "",
    page: 1,
    pageSize: 10,
  }
) => {
  const { data } = await api.get("/users", { params });
  return Array.isArray(data) ? data : data.items ?? [];
};

export const getUserById = async (id: string) =>
  (await api.get(`/users/${id}`)).data;

export const createUser = async (payload: any & { id?: string }) => {
  const { id, ...body } = payload ?? {};
  if (id) return (await api.post(`/users/${id}`, body)).data;
  return (await api.post("/users", body)).data;
};

// Update por PATCH (según tu captura)
export const updateUser = async (id: string, payload: any) =>
  (await api.patch(`/users/${id}`, payload)).data;

export const deleteUser = async (id: string) =>
  (await api.delete(`/users/${id}`)).data;
