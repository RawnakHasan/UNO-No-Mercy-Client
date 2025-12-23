import { createRoot } from "react-dom/client";
import "./index.css";
import { ThemeProvider } from "@/providers/ThemeProvider.tsx";
import { RouterProvider } from "react-router";
import { router } from "@/router/routes.tsx";
import { Toaster } from "@/components/ui/sonner";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
    <RouterProvider router={router} />
    <Toaster position="top-center" />
  </ThemeProvider>
);
