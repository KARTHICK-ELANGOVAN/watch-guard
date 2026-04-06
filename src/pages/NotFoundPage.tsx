import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { routePaths } from "@/routes/paths";

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-[32px] border border-slate-200 bg-white px-6 text-center shadow-[0_14px_40px_-28px_rgba(15,23,42,0.35)]">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">
        404
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-500">
        The route exists in the shared router, but this destination has not been built yet.
      </p>
      <Link to={routePaths.dashboard}>
        <Button className="mt-6 h-11 rounded-2xl bg-[#d90b0b] px-5 text-white hover:bg-[#bf0909]">
          Return to Dashboard
        </Button>
      </Link>
    </div>
  );
}
