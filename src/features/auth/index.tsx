import AuthLayout from "@/app/layouts/AuthLayout";
import LoginPage from "./pages/LoginPage";

export const authRoutes = [
  {
    path: "login",
    element: <AuthLayout />,
    // loader: protectedLoader(), // logged-in users only
    children: [
      {
        index: true,
        element: <LoginPage />,
      },
    ],
  },
];
