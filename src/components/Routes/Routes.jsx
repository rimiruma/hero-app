import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import ErrorPage from "../ErrorPage/ErrorPage";
import Home from "../Home/Home";
import AppDetails from "../AppDetails/AppDetails";
import AllAppPage from "../AllAppPage/AllAppPage";
import MyInstallationPage from "../MyInstallationPage/MyInstallationPage";
import ArrorPage from "../ArrorPage/ArrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("/appsData.json"),
      },
      {
        path: "/appDetails/:id",
        loader: () => fetch("/appsData.json"),
        Component: AppDetails,
      },
      {
        path: "/allApps",
        Component: AllAppPage,
      },
      {
        path: "/installation",
        Component: MyInstallationPage,
      },

      {
    path: "*",  
    element: <ArrorPage />,
  },

    ],
  },
]);
