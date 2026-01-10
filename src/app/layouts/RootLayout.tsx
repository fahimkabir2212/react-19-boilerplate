import { Outlet } from "react-router";
import { Toaster } from "sonner";

export default function RootLayout() {
  return (
    <div className="min-h-screen">
      <Toaster richColors position="bottom-center" />
      <Outlet />
    </div>
  );
}
