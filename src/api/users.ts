
import api from "./axios";

export interface WarehouseUser {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: "ADMIN" | "AUDITOR" | "TECHNICIAN";
  is_active: boolean;
}

export interface CreateUserRequest {
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
  role: "AUDITOR" | "TECHNICIAN";
  password: string;
}

export interface UpdateUserRequest {
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: "AUDITOR" | "TECHNICIAN";
  is_active?: boolean;
}

export const getUsers = async (): Promise<WarehouseUser[]> => {
  const response = await api.get("/auth/users/");
  return response.data;
};

export const createUser = async (data: CreateUserRequest) => {
  const response = await api.post("/auth/users/", data);
  return response.data;
};

export const updateUser = async (
  id: number,
  data: UpdateUserRequest
) => {
  const response = await api.patch(`/auth/users/${id}/`, data);
  return response.data;
};

export const resetUserPassword = async (id: number, new_password: string) =>
  (await api.post(`/auth/users/${id}/reset-password/`, { new_password })).data;