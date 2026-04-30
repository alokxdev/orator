import { useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Register({ onClose }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { signupUser, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signupUser({ username, password });
      navigate("/");
    } catch (err) {
      alert(err);
    }
  };

  return (
    /* 1. Fixed Overlay: Matches Login modal for consistent UX */
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 backdrop-blur-sm bg-black/40 animate-in fade-in duration-300">
      {/* 2. Background Click Area: Closes the modal */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* 3. The Signup Card */}
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-md bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-300"
      >
        {/* Refined Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-6 right-8 text-gray-400 hover:text-black transition-colors"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Create Account
          </h1>
          <p className="text-gray-500 mt-2">Join the Orator community today.</p>
        </div>

        <div className="space-y-4">
          {/* Username Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
              Username
            </label>
            <input
              type="text"
              placeholder="johndoe"
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-black transition-all outline-none"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-black transition-all outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            disabled={loading || !username || !password}
            className="w-full bg-black text-white font-bold py-4 rounded-2xl hover:bg-gray-800 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed mt-4 shadow-lg shadow-black/10"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Creating account...
              </span>
            ) : (
              "Sign Up"
            )}
          </button>
        </div>

        {/* Redirect to Login */}
        <p className="text-center text-sm text-gray-500 mt-8">
          Already have an account?{" "}
          <Link to="/login" className="text-black font-bold hover:underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}
