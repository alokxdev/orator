import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { usePostStore } from "../store/post.store.js";
import { getPostById } from "../services/post.service.js";
import { Link } from "react-router-dom";

export default function BlogDetails() {
  const { id } = useParams();
  const { currentPost, fetchPostById, loading, error } = usePostStore();

  useEffect(() => {
    fetchPostById(id);
  }, [id]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (!currentPost) return null;

  return (
    <main className="min-h-screen bg-white pt-32 pb-20 px-4 relative">
      {/* Floating Back Button - Simple & Minimal */}
      <Link
        to="/"
        className="fixed bottom-8 left-8 z-50 flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-gray-200 px-5 py-2.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-gray-600 hover:text-black font-medium"
      >
        <span className="text-xl">←</span>
        <span>Back to Feed</span>
      </Link>

      <article className="max-w-3xl mx-auto">
        {/* Editorial Header */}
        <div className="flex items-center gap-2 mb-6">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
            Published in
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-black">
            Orator Feed
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8 leading-[1.1] tracking-tight">
          {currentPost.title}
        </h1>

        {/* Author Info Row */}
        <div className="flex items-center gap-4 mb-10 pb-10 border-b border-gray-100">
          <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-bold text-lg">
            {currentPost.author?.username?.[0].toUpperCase()}
          </div>
          <div>
            <p className="font-bold text-gray-900 text-lg leading-none">
              {currentPost.author?.username}
            </p>
            <p className="text-sm text-gray-500 mt-1.5">
              {new Date(currentPost.createdAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* Blog Content */}
        <div className="text-gray-800 text-xl leading-relaxed whitespace-pre-wrap selection:bg-black selection:text-white">
          {currentPost.content}
        </div>
      </article>
    </main>
  );
}
