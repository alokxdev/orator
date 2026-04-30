import { create } from "zustand";
import { getAllPosts, getPostById } from "../services/post.service.js";

export const usePostStore = create((set) => ({
  posts: [],
  loading: false,
  error: null,
  currentPost: null,

  fetchPosts: async () => {
    try {
      set({ loading: true, error: null });
      const data = await getAllPosts();
      set({ posts: data, loading: false });
    } catch (err) {
      set({ error: err, loading: false });
    }
  },

  fetchPostById: async (id) => {
    try {
      set({ loading: true, error: false, currentPost: null });
      const data = await getPostById(id);
      set({ currentPost: data, loading: false });
    } catch (err) {
      set({ error: err, loading: false });
    }
  },
}));
