import { Home } from "@/pages";
import DeckVisualizer from "@/pages/DeckVisualizer";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/deck-visual", element: <DeckVisualizer /> },
]);
