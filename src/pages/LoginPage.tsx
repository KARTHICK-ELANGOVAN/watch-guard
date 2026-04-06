import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { routePaths } from "@/routes/paths";

export function LoginPage() {
  return (
    <div>
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
        <ShieldCheck size={28} />
      </div>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900">
        Partner Sign In
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Auth layout example wired into the shared routing structure.
      </p>

      <form className="mt-8 space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="h-12 w-full rounded-2xl border border-slate-200 px-4 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
        />
        <input
          type="password"
          placeholder="Password"
          className="h-12 w-full rounded-2xl border border-slate-200 px-4 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
        />
        <Button className="h-12 w-full rounded-2xl bg-[#d90b0b] text-white hover:bg-[#bf0909]">
          Sign In
        </Button>
      </form>

      <p className="mt-6 text-sm text-slate-500">
        Want to explore the portal UI?{" "}
        <Link to={routePaths.dashboard} className="font-semibold text-sky-600">
          Open the dashboard
        </Link>
      </p>
    </div>
  );
}
