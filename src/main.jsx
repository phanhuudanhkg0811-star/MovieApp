import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./pages/HomePage";
// import MovieDetail from "./pages/MovieDetail";
import RootLayout from "./pages/RootLayout";
// import TVShowDetail from "./pages/TVShowDetail";
import ModalProvider from "./context/ModalProvider";
// import SearchPage from "./pages/SearchPage";
// import PeopleDetail from "./pages/PeopleDetail";

const MovieDetail = React.lazy(() => import("./pages/MovieDetail"))
const TVShowDetail = React.lazy(() => import("./pages/TVShowDetail"))
const PeopleDetail = React.lazy(() => import("./pages/PeopleDetail"))
const NotFoundPage = React.lazy(() => import("./pages/NotFoundPage"))
const SearchPage = React.lazy(() => import("./pages/SearchPage"))


const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/movie/:id",
        element: <MovieDetail />,
      },
      {
        path: "/tv/:id",
        element: <TVShowDetail />,
      },
      {
        path: "/people/:id",
        element: <PeopleDetail />,
      },
      {
        path: "/search",
        element: <SearchPage/>
      },
      {
        // Catch-all route for any unmatched paths
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ModalProvider>
      <RouterProvider router={router} />
    </ModalProvider>
  </StrictMode>,
);
