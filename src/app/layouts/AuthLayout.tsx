import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex gap-4 p-4">
      {/* Left side / Auth content */}
      <div className="flex flex-1 items-center justify-center border border-zinc-100 rounded-lg">
        <Outlet />
      </div>
      {/* Right side / Branding (optional) */}
      <div className="hidden md:flex w-1/2 bg-red-100 items-center bg justify-center rounded-lg">
        <h1 className="text-2xl font-semibold">My App</h1>
      </div>
    </div>
  );
}
