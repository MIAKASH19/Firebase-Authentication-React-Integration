import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Hero from "./Components/Hero.jsx";
import { About } from "./Components/About.jsx";
import Login from "./Components/Login.jsx";
import Register from "./Components/Register.jsx";
import Login2 from "./Components/Login2.jsx";
import SignIn from "./Components/SignIn.jsx";
import Login3 from "./Components/Login3.jsx";
import Orders from "./Components/Orders.jsx";
import Dashboard from "./Components/Dashboard.jsx";
import AuthProvider from "./Contexts/AuthProvider";
import PrivateRoute from "./Components/PrivateRoute.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        path: "/",
        Component: Hero,
      },
      {
        path: "/sign-in",
        Component: SignIn,
      },
      {
        path: "/login3",
        Component: Login3,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/dashboard",
        element: <PrivateRoute><Dashboard></Dashboard></PrivateRoute>,
      },
      {
        path: "/orders",
        element: <PrivateRoute><Orders></Orders></PrivateRoute>,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
