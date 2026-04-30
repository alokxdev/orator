import { api } from "./api";

export const CreatePost = async (data) => {
  const res = await api.post("/api/posts/createPost", data);
  return res.data;
};

export const getAllPosts = async () => {
  const res = await api.get("/api/posts");
  return res.data;
};

export const getPostById = async (id) => {
  try {
    const res = await api.get(`/api/posts/${id}`);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const updatePost = async (id, data) => {
  const res = await api.put(`/api/posts/${id}`, data);
  return res.data;
};

export const deletePost = async (id) => {
  const res = await api.delete(`/api/posts/${id}`);
  return res.data;
};
