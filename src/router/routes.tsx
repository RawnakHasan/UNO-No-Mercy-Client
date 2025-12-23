import { DeckVisualizer, Home } from "@/pages";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/deck-visual", element: <DeckVisualizer /> },
]);
