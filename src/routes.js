import { lazy } from "react";
import Home from "./components/home";
import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/layout";
import ProtectedRoute from "./components/protectedRoute";

const Users = lazy(() => import("./components/users"));
const SearchUser = lazy(() => import("./components/searchUser"));
const Login = lazy(() => import("./components/login"));
const AuthProfile = lazy(() => import("./components/authProfile"));
const UserProfile = lazy(() => import("./components/userProfile"));
const NotFound = lazy(() => import("./components/notfound"));
const AboutUs = lazy(() => import("./components/about"));
const RepoDetails = lazy(() => import("./components/repoDetail"));

export function createAppRoutes(authProps) {
  return createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <NotFound />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "users",
          element: (
            <ProtectedRoute isLogged={authProps.isLogged}>
              <Users {...authProps} />
            </ProtectedRoute>
          ),
        },
        {
          path: "search",
          element: <SearchUser {...authProps} />,
        },
        {
          path: "login",
          element: <Login {...authProps} />,
        },
        {
          path: "authProfile",
          element: (
            <ProtectedRoute isLogged={authProps.isLogged}>
              <AuthProfile {...authProps} />
            </ProtectedRoute>
          ),
        },
        {
          path: "user/:username",
          element: <UserProfile {...authProps} />,
        },
        {
          path: "about",
          element: <AboutUs {...authProps} />,
        },
        {
          path: "repo/:username/:reponame",
          element: <RepoDetails {...authProps} />,
        },
        {
            path: "*",
            element: <NotFound />,
        }
      ],
    },
  ]);
}
