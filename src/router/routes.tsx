import { DeckVisualizer, Home, Room } from "@/pages";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/deck-visual", element: <DeckVisualizer /> },
  { path: "/room/:roomId", element: <Room /> },
]);
