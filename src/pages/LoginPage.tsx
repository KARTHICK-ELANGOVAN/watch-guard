import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";

import { routePaths } from "@/routes/paths";

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
  };

  return (
    <div className="w-full rounded-[26px] border border-slate-200 bg-white px-6 py-8 shadow-[0_18px_40px_-34px_rgba(15,23,42,0.22)] sm:px-8 sm:py-9 lg:px-10">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#16325c] sm:text-4xl">
          Partner Portal Login
        </h1>
        <p className="mt-4 max-w-[520px] text-base leading-7 text-slate-600">
          Sign in to manage your WatchGuard subscriptions and account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-9 space-y-6">
        <div>
          <label
            htmlFor="login-email"
            className="mb-3 block text-[15px] font-semibold text-slate-700"
          >
            Partner Email
          </label>
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="your.email@company.com"
            className="h-14 w-full rounded-2xl border border-sky-600 bg-white px-5 text-base text-slate-900 outline-none transition focus:border-sky-700 focus:ring-4 focus:ring-sky-100"
          />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-3 block text-[15px] font-semibold text-slate-700"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="h-14 w-full rounded-2xl border border-slate-300 bg-white px-5 pr-14 text-base text-slate-900 outline-none transition focus:border-sky-600 focus:ring-4 focus:ring-sky-100"
            />
            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              className="absolute inset-y-0 right-4 flex items-center text-slate-400 transition hover:text-slate-600"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-b border-slate-200 pb-7 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-3 text-[15px] text-slate-600">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              className="h-6 w-6 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
            />
            Remember me
          </label>
          <button
            type="button"
            className="text-left text-[15px] font-semibold text-sky-600 transition hover:text-sky-700"
          >
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          className="h-14 w-full rounded-2xl bg-[#d90b0b] text-lg font-semibold text-white transition hover:bg-[#bf0909]"
        >
          Sign In
        </button>
      </form>

      <p className="mt-10 text-center text-[15px] text-slate-500">
        New to WatchGuard?{" "}
        <button type="button" className="font-semibold text-sky-600 transition hover:text-sky-700">
          Apply to become a partner →
        </button>
      </p>

      <p className="mt-6 text-center text-sm text-slate-400">
        <Link to={routePaths.dashboard} className="font-medium text-slate-500 hover:text-slate-700">
          Preview dashboard
        </Link>
      </p>
    </div>
  );
}
