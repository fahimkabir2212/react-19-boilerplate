import type { RouteObject } from "react-router";
import { authRoutes } from "@/features/auth";
import RootLayout from "../layouts/RootLayout";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      // ------------------
      // App pages
      // ------------------
      {
        index: true,
        element: <>Home Page</>,
      },
      {
        path: "users",
        element: <>Users Page</>,
      },
      {
        path: "roles",
        element: <>Roles Page</>,
      },
      {
        path: "permissions",
        element: <>Permissions Page</>,
      },

      // ------------------
      // Auth pages
      // ------------------
      ...authRoutes,
    ],
  },
];
