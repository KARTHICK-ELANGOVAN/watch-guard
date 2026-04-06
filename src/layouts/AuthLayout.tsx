import { Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#f3f6fb] lg:h-screen lg:overflow-hidden">
      <div className="grid min-h-screen lg:h-screen lg:grid-cols-[minmax(0,1.05fr)_minmax(420px,0.95fr)]">
        <div className="relative hidden overflow-hidden bg-[#1f3157] lg:flex">
          <div
            className="absolute inset-0 opacity-100"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "88px 88px",
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.12),transparent_28%)]" />

          <div className="relative z-10 flex w-full flex-col justify-center px-14 py-16 xl:px-20">
            <div className="mb-14 flex items-center ">
              <p className="text-2xl font-semibold tracking-tight text-white">WatchGuard</p>
            </div>

            <div className="mx-auto w-full max-w-[540px] text-center">
             
              <h1 className="text-4xl font-semibold leading-tight text-white xl:text-5xl">
                Your Partner. Your Portal.
              </h1>
              <p className="mx-auto mt-6 max-w-[520px] text-xl leading-9 text-slate-200">
                Manage your security subscriptions, expand your services, and grow
                your business with WatchGuard.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="w-full max-w-[620px]">
            <div className="mb-8 lg:hidden">
              <p className="text-2xl font-semibold tracking-tight text-[#1f3157]">
                WatchGuard
              </p>
              <p className="mt-2 text-sm text-slate-500">Partner Portal</p>
            </div>

            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
