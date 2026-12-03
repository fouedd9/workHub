import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "../layout/DashboardLayout";
import DashboardPage from "../pages/DashboardPage";
import { ProtectedRoute } from "./ProtectedRoute";
import LoginPage from "../pages/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";
import ErrorPage from "../pages/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <DashboardLayout />,

        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: "employees",
            errorElement: <ErrorPage />,
            lazy: async () => {
              const module = await import("../pages/EmployeesPage");

              return {
                Component: module.default,
              };
            },
          },
          {
            path: "employees/:id",
            lazy: async () => {
              const module = await import("../pages/EmployeeDetailsPage");

              return {
                Component: module.default,
              };
            },
          },
          {
            path: "settings",
            lazy: () => import("../pages/SettingsPage"),
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
