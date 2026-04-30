import { Link, useLocation } from "react-router-dom";

export default function Sidenav() {
  const location = useLocation();

  // Helper function to style active links
  const isActive = (path) => location.pathname === path;

  const navLinks = [
    {
      name: "Home",
      path: "/",
      icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    },
    {
      name: "Library",
      path: "/me/lists",
      icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
    },
    {
      name: "Profile",
      path: "/me",
      icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    },
  ];

  return (
    <aside className="w-64 h-[calc(100vh-64px)] sticky top-[64px] border-r border-gray-100 bg-white flex flex-col py-8 px-4">
      <nav className="space-y-2">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
              isActive(link.path)
                ? "bg-gray-50 text-black"
                : "text-gray-500 hover:bg-gray-50 hover:text-black"
            }`}
          >
            <svg
              className={`w-5 h-5 transition-colors ${
                isActive(link.path)
                  ? "text-black"
                  : "text-gray-400 group-hover:text-black"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d={link.icon}
              />
            </svg>
            <span className="font-medium text-sm">{link.name}</span>
          </Link>
        ))}
      </nav>

      {/* Optional: Bottom section for Logout or Settings */}
      <div className="mt-auto border-t border-gray-100 pt-6">
        <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
          Personal
        </p>
      </div>
    </aside>
  );
}
