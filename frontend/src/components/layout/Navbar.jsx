import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import BeeLogo from "../../assets/bee-svgrepo-com.svg";

export default function Navbar({ changeLayout }) {
  const { user, token } = useAuth();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Grouping Logo and Search together */}
        <div className="flex items-center gap-4 flex-1">
          {" "}
          {/* Reduced gap-6 to gap-4 */}
          {/* 1. Improved Hamburger Button */}
          {/* Button is now the 'group' and the relative parent */}
          <button
            onClick={changeLayout}
            className="relative group p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors flex items-center justify-center"
            aria-label="Toggle Sidebar"
          >
            <svg
              className="w-6 h-6 text-gray-600 group-hover:text-black transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M3 6h18M3 12h18M3 18h18"
              />
            </svg>

            {/* Tooltip: Now perfectly aligned to the button's center */}
            <span className="absolute top-[120%] left-1/2 -translate-x-1/2 whitespace-nowrap bg-black text-white text-[10px] font-medium px-2 py-1 rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[60] pointer-events-none shadow-md">
              Open Menu
              {/* Small triangle arrow */}
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-black"></span>
            </span>
          </button>
          {/* 2. Logo - Tighter gap with Hamburger */}
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl font-bold text-gray-900 tracking-tight shrink-0"
          >
            <img
              src={BeeLogo}
              alt="Orator Bee Logo"
              className="w-7 h-7 object-contain"
            />
            <span>Orator</span>
          </Link>
          {/* 3. Search Field - Now closer to "Orator" */}
          <div className="max-w-[200px] w-full hidden md:block ml-2">
            {" "}
            {/* Added slight margin-left instead of large gap */}
            <div className="relative group">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-gray-50 border border-transparent text-sm rounded-full py-1.5 pl-9 pr-4 focus:bg-white focus:border-gray-200 outline-none transition-all placeholder:text-gray-400 cursor-not-allowed"
                disabled
              />
            </div>
          </div>
        </div>

        {/* RIGHT: Navigation Links */}
        <div className="flex items-center gap-6 ml-4">
          {/* 1. Tags Link with SVG */}
          <Link
            to="/tags"
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors"
          >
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
                d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
              />
            </svg>
            <span>Tags</span>
          </Link>

          {/* 2. Write Link with Writing SVG */}
          <Link
            to="/create"
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors"
          >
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
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            <span>Write</span>
          </Link>

          {token && user ? (
            <Link
              to="/profile"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-black text-white font-bold hover:bg-gray-800 transition-all shadow-sm"
            >
              {user.username[0].toUpperCase()}
            </Link>
          ) : (
            <Link
              to="/login"
              className="px-5 py-2 rounded-full bg-black text-white hover:bg-gray-800 transition-colors font-medium text-sm"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
