import { createBrowserRouter } from "react-router";
import App from "../layouts/App";
import Home from "../pages/Home";
import AllAppsPage from "../pages/AllAppsPage";
import LoadingPage from "../ui/LoadingPage";
import AppDetails from "../pages/AppDetails";
import MyInstallation from "../pages/MyInstallation";
import ErrorPage from "../ui/Error404";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    errorElement: <ErrorPage></ErrorPage>,
    hydrateFallbackElement: <LoadingPage></LoadingPage>,
    children: [
      {
        path: "",
        element: <Home></Home>,
        loader: () => fetch("https://hero-app-store-server.onrender.com/apps"),
      },
      {
        path: "/apps",
        element: <AllAppsPage></AllAppsPage>,
        // loader: () =>
        //   fetch(
        //     "https://hero-app-store-server.onrender.com/apps?limit=10&skip=10",
        //   ),
      },
      {
        path: "/apps/:id",
        element: <AppDetails></AppDetails>,
        loader: ({ params }) =>
          fetch(`https://hero-app-store-server.onrender.com/apps/${params.id}`),
      },
      {
        path: "/installations",
        element: <MyInstallation></MyInstallation>,
        loader: () => fetch("https://hero-app-store-server.onrender.com/apps"),
      },
      {
        path: "/blogs",
        element: <h2>Single Items</h2>,
      },
    ],
  },
]);

export default router;
