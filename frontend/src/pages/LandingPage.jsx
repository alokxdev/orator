import BeeLogo from "../assets/beesilowhite.svg";
import AppleLogo from "../assets/apple-173-svgrepo-com.svg";
import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

export default function LandingPage() {
  const [isSignupOpen, setSignupOpen] = useState(false);
  const [isSigninOpen, setSigninOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-white">
      {/* LEFT SIDE: Brand Hero */}
      <div className="flex-1 bg-black flex items-center justify-center p-12 relative overflow-hidden">
        {/* Decorative background element for depth */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-200 via-transparent to-transparent" />

        <img
          src={BeeLogo}
          alt="Orator Bee Logo"
          /* Significantly larger: w-64 on mobile, 450px on desktop */
          className="w-64 h-64 md:w-[450px] md:h-[450px] object-contain relative z-10 transition-transform duration-1000 hover:scale-105 ease-out"
        />
      </div>

      {/* RIGHT SIDE: Action Area */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-20 py-12">
        <div className="max-w-md w-full mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tighter leading-tight mb-12">
            Stay curious!
          </h1>

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
              Join today.
            </h2>

            {/* Social Buttons */}
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-200 rounded-full font-medium text-gray-700 hover:bg-gray-50 transition-all">
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  className="w-5 h-5"
                  alt="Google"
                />
                Sign up with Google
              </button>
              <button className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-200 rounded-full font-medium text-gray-700 hover:bg-gray-50 transition-all">
                <img src={AppleLogo} className="w-5 h-5" alt="Apple" />
                Sign up with Apple
              </button>
            </div>

            <div className="flex items-center gap-4 my-6">
              <div className="h-px flex-1 bg-gray-100"></div>
              <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                or
              </span>
              <div className="h-px flex-1 bg-gray-100"></div>
            </div>

            <button
              onClick={() => setSignupOpen(true)}
              className="w-full bg-black text-white font-bold py-4 rounded-full hover:bg-gray-800 transition-all shadow-lg shadow-black/10"
            >
              Create account
            </button>

            <p className="text-[11px] text-gray-500 leading-relaxed px-2">
              By signing up, you agree to the{" "}
              <span className="underline cursor-pointer">Terms of Service</span>{" "}
              and{" "}
              <span className="underline cursor-pointer">Privacy Policy</span>,
              including{" "}
              <span className="underline cursor-pointer">Cookie Use</span>.
            </p>
          </div>

          <div className="mt-16 pt-8 border-t border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 text-lg">
              Already have an account?
            </h3>
            <button
              onClick={() => setSigninOpen(true)}
              className="w-full border border-gray-200 text-black font-bold py-3 rounded-full hover:bg-gray-50 transition-all"
            >
              Sign in
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {isSigninOpen && <Login onClose={() => setSigninOpen(false)} />}
      {isSignupOpen && <Register onClose={() => setSignupOpen(false)} />}
    </div>
  );
}
