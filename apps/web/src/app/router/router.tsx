import { createBrowserRouter } from "react-router";

import RootLayout from "@/app/layouts/RootLayout";
import DashboardLayout from "@/app/layouts/DashboardLayout";

import { LandingPage } from "@/features/landing";
import { LoginPage, RegisterPage } from "@/features/auth/pages";
import DashboardPage from "@/pages/Dashboard";
import NotFoundPage from "@/pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);