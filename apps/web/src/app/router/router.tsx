import { createBrowserRouter } from "react-router";

import RootLayout from "@/app/layouts/RootLayout";
import DashboardLayout from "@/app/layouts/DashboardLayout";

import { LandingPage } from "@/features/landing";
import {
  LoginPage,
  RegisterPage,
  ForgotPasswordPage,
  ResetPasswordPage,
} from "@/features/auth/pages";

import { DashboardPage } from "@/features/dashboard/pages";
import { JobDigestPage } from "@/features/job-digest";

import { OnboardingPage } from "@/features/onboarding/pages/OnboardingPage";

import NotFoundPage from "@/pages/NotFound";

import PublicRoute from "./PublicRoute";
import ProtectedRoute from "./ProtectedRoute";
import { ProfilePage } from "@/features/profile";
import { SettingsPage } from "@/features/settings";
import { ApplicationsPage } from "@/features/applications";
import { ResumeReviewPage } from "@/features/resume-review";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: (
          <PublicRoute>
            <LandingPage />
          </PublicRoute>
        ),
      },
      {
        path: "login",
        element: (
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        ),
      },
      {
        path: "register",
        element: (
          <PublicRoute>
            <RegisterPage />
          </PublicRoute>
        ),
      },
      {
        path: "forgot-password",
        element: (
          <PublicRoute>
            <ForgotPasswordPage />
          </PublicRoute>
        ),
      },
      {
        path: "reset-password",
        element: <ResetPasswordPage />,
      },
    ],
  },

  {
    path: "/onboarding",
    element: (
      <ProtectedRoute>
        <OnboardingPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },

      {
        path: "job-digest",
        element: <JobDigestPage />,
      },
      {
        path: "applications",
        element: <ApplicationsPage />,
      },
      {
        path: "resume-review",
        element: <ResumeReviewPage />,
      },
      {
        path: "profile",
        element: <ProfilePage />,
      },
      {
        path: "settings",
        element: <SettingsPage />,
      },
    ],
  },

  {
    path: "*",
    element: <NotFoundPage />,
  },
]);