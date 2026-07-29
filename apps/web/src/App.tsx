import AppProviders from "@/app/providers/AppProviders";
import AppRouter from "@/app/router/AppRouter";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <AppProviders>
      <AppRouter />
      <Toaster richColors position="top-right" />
    </AppProviders>
  );
}