import { Link } from "react-router-dom";

export default function BlogCard({ post }) {
  return (
    <div className="group border-b border-gray-100 py-10 last:border-0 transition-all duration-300">
      {/* 1. Header: Author Info */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center text-[10px] text-white font-bold">
          {post.author.username[0].toUpperCase()}
        </div>
        <span className="text-sm font-semibold text-gray-900">
          {post.author.username}
        </span>
        <span className="text-xs text-gray-400 font-medium ml-1">in</span>
        <span className="text-xs font-bold text-gray-700 hover:underline cursor-pointer">
          Article
        </span>
      </div>

      {/* 2. Main Content Link */}
      <Link to={`/post/${post._id}`} className="block">
        <h2 className="text-2xl font-bold text-gray-900 leading-tight group-hover:text-gray-700 transition-colors">
          {post.title}
        </h2>
        <p className="text-gray-600 mt-2 leading-relaxed text-sm md:text-base line-clamp-3">
          {post.content.slice(0, 200)}...
        </p>
      </Link>

      {/* 3. Footer: Date & Engagement Icons */}
      <div className="flex items-center justify-between mt-6">
        <div className="flex items-center gap-4">
          {/* Date */}
          <span className="text-sm text-gray-500">
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>

          <div className="flex items-center gap-4 ml-2 border-l border-gray-200 pl-4">
            {/* Like Icon */}
            <button className="text-gray-500 hover:text-red-500 transition-colors">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>

            {/* Comment Icon */}
            <button className="text-gray-500 hover:text-blue-500 transition-colors">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Bookmark Icon */}
        <button className="text-gray-500 hover:text-black transition-colors">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
