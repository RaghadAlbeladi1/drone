import { MiskLogo } from "./MiskLogo";
import { Mail, Key, ArrowRight } from "lucide-react";

export function LoginScreen() {
  return (
    <div className="w-[390px] h-[844px] bg-gradient-to-br from-neutral-950 via-neutral-900 to-purple-950/20 relative overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-20 -right-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -left-20 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl" />

      <div className="relative h-full flex flex-col px-8 py-16">
        {/* Logo */}
        <div className="flex justify-center mb-16">
          <MiskLogo className="w-32 h-12 text-white" />
        </div>

        {/* Title */}
        <div className="mb-12 text-center">
          <h1 className="text-white mb-2">Welcome to MiskMotion</h1>
          <p className="text-neutral-400 text-sm">Smart mobility for Misk City</p>
        </div>

        {/* Form */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Email input */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl blur-sm" />
            <div className="relative bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center gap-3">
              <Mail className="w-5 h-5 text-purple-400" />
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 bg-transparent text-white placeholder:text-neutral-500 outline-none"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl blur-sm" />
            <div className="relative bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center gap-3">
              <Key className="w-5 h-5 text-purple-400" />
              <input
                type="password"
                placeholder="Password"
                className="flex-1 bg-transparent text-white placeholder:text-neutral-500 outline-none"
              />
            </div>
          </div>

          {/* Sign in button */}
          <button className="relative mt-4 group">
            <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-500 rounded-2xl blur-lg opacity-60 group-hover:opacity-80 transition-opacity" />
            <div className="relative bg-gradient-to-r from-green-600 to-green-500 rounded-2xl px-6 py-4 flex items-center justify-center gap-2">
              <span className="text-white">Sign in with Email</span>
              <ArrowRight className="w-5 h-5 text-white" />
            </div>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/20" />
            <span className="text-neutral-500 text-sm">or</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/20" />
          </div>

          {/* Misk ID button */}
          <button className="relative group">
            <div className="absolute inset-0 bg-white/5 rounded-2xl blur-sm" />
            <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/20 rounded-2xl px-6 py-4 flex items-center justify-center gap-2 group-hover:border-purple-400/50 transition-colors">
              <span className="text-white">Sign in with Misk ID</span>
            </div>
          </button>

          {/* Create account */}
          <button className="relative group">
            <div className="absolute inset-0 bg-white/5 rounded-2xl blur-sm" />
            <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/20 rounded-2xl px-6 py-4 flex items-center justify-center gap-2 group-hover:border-purple-400/50 transition-colors">
              <span className="text-white">Create Account</span>
            </div>
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-neutral-500 text-xs">
            By continuing, you agree to our Terms of Service
          </p>
        </div>
      </div>
    </div>
  );
}