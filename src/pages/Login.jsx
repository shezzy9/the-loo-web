import { useEffect, useRef } from "react";
import { MapPin, Mail, Lock, ArrowRight } from "lucide-react";
import gsap from "gsap";

export default function Login() {
  const formRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Animate the form elements cascading in one by one
    gsap.fromTo(
      formRef.current.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.2,
      },
    );

    // Animate the side branding text
    gsap.fromTo(
      textRef.current,
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 1, ease: "power3.out" },
    );
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-950 font-sans">
      {/* LEFT SIDE - Hero Image & Branding (Hidden on mobile) */}
      <div className="relative hidden lg:flex w-1/2 bg-[url('https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=2064&auto=format&fit=crop')] bg-cover bg-center">
        {/* Dark Gradient Overlay to make text readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 to-slate-900/60 backdrop-blur-[2px]"></div>

        <div
          className="relative z-10 flex flex-col justify-between p-16 xl:p-24 w-full"
          ref={textRef}
        >
          {/* Logo Area */}
          <div className="flex items-center gap-4">
            <div className="bg-cyan-500/10 p-3 rounded-2xl border border-cyan-500/30 backdrop-blur-md">
              <MapPin className="text-cyan-400 w-8 h-8" />
            </div>
            <span className="text-2xl font-bold text-white tracking-widest">
              THE LOO APP
            </span>
          </div>

          {/* Value Proposition */}
          <div>
            <h1 className="text-5xl xl:text-6xl font-extrabold text-white leading-tight mb-6">
              Smart Sanitation <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Management.
              </span>
            </h1>
            <p className="text-slate-400 text-lg max-w-md leading-relaxed">
              The centralized dashboard for local authorities to manage public
              facilities, analyze feedback, and ensure clean restrooms for
              everyone.
            </p>
          </div>

          <div className="text-slate-600 text-sm font-medium tracking-wide">
            © 2026 The Loo App. All rights reserved.
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - Secure Login Form */}
      <div className="relative flex w-full lg:w-1/2 items-center justify-center p-8 sm:p-16 lg:p-24 overflow-hidden">
        {/* Subtle background glows */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-900/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="w-full max-w-md z-10" ref={formRef}>
          {/* Mobile Branding (Only shows on small screens) */}
          <div className="flex lg:hidden items-center justify-center gap-3 mb-12">
            <div className="bg-cyan-500/10 p-3 rounded-xl border border-cyan-500/30">
              <MapPin className="text-cyan-400 w-8 h-8" />
            </div>
            <span className="text-3xl font-bold text-white tracking-widest">
              THE LOO APP
            </span>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">
              Admin Portal
            </h2>
            <p className="text-slate-400">
              Enter your authorized credentials to continue.
            </p>
          </div>

          <form className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Work Email
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-cyan-400 text-slate-500">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  type="email"
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white placeholder-slate-600 focus:bg-slate-900 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all shadow-inner"
                  placeholder="admin@thelooapp.com"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-semibold text-slate-300">
                  Password
                </label>
                <a
                  href="#"
                  className="text-sm font-medium text-cyan-500 hover:text-cyan-400 transition-colors"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-cyan-400 text-slate-500">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  type="password"
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white placeholder-slate-600 focus:bg-slate-900 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all shadow-inner"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Action Button */}
            <button
              type="button"
              className="w-full mt-8 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-4 px-4 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] flex justify-center items-center gap-2 group"
            >
              Secure Login
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
