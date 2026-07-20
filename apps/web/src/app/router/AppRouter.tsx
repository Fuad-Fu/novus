import { RouterProvider } from "react-router";
import { router } from "./router";

export default function AppRouter() {
    return <RouterProvider router={router} />;
}