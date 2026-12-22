import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Attente from "@pages/Attente";
import Accueil from "@pages/Accueil";
import DateRe from "@pages/Date";
import DailyMess from "@pages/Daily";
import MiniGame from "@pages/MiniGame";
import Memory from "@components/Game/Memory";
import Motus from "@components/Game/Motus";

import "@styles/colors.css";
import "@styles/styles.css"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Attente />
  },
  {
    path: "/Love",
    element: <Accueil />
  },
  {
    path: "/Mots",
    element: <DailyMess />
  },
  {
    path: "/Date",
    element: <DateRe />
  },
  {
    path: "/Jeux",
    element: <MiniGame />
  },
  {
    path: "/Jeux/memory",
    element: <Memory />
  },
  {
    path: "/Jeux/motus",
    element: <Motus />
  },

], {
  basename: "/Surprise",
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
