import { api } from "./api";

export const getMyProfile = async () => {
  const res = await api.get("/api/users/me");
  return res.data;
};

export const updateMyProfile = async (data) => {
  const res = await api.put("/api/users/me", data);
  return res.data;
};

export const getUserById = async (id) => {
  const res = await api.get(`/api/users/${id}`);
  return res.data;
};
