import { Outlet } from "react-router";

export default function RootLayout() {
  return (
    <div className="min-h-screen">
      {/* Global Header */}
      <header className="border-b p-4">My App</header>

      {/* Route content */}
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
}
