import { useEffect } from "react";
import { usePostStore } from "../store/post.store";
import BlogList from "../components/blog/BlogList";

export default function Home() {
  const { posts, loading, error, fetchPosts } = usePostStore();

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    /* 1. min-h-screen ensures background covers the page. 
     pt-[64px] matches the navbar height exactly to start content right below it. */
    <div className="min-h-screen bg-white pt-[64px] pb-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 2. Sticky Tab Bar */}
        {/* Use top-0 because the padding-top on the parent handles the navbar offset.
          If that doesn't work, use top-[64px] (adjust 64 to your exact nav height). */}
        <div className="sticky top-[64px] z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 mb-8 pt-6">
          <div className="flex gap-8">
            <button className="pb-3 text-sm font-bold text-gray-900 border-b-2 border-black transition-all">
              For you
            </button>

            <button className="pb-3 text-sm font-medium text-gray-500 hover:text-gray-900 transition-all">
              Following
            </button>
          </div>
        </div>

        {/* 3. The Feed */}
        <BlogList posts={posts} />
        {/* Sidebar */}
      </div>
    </div>
  );
}
