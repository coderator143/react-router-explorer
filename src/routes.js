import { lazy } from "react";
import Home from "./components/home";

const Users = lazy(() => import("./components/users"));
const SearchUser = lazy(() => import("./components/searchUser"));
const Login = lazy(() => import("./components/login"));
const AuthProfile = lazy(() => import("./components/authProfile"));
const UserProfile = lazy(() => import("./components/userProfile"));
const NotFound = lazy(() => import("./components/notfound"));
const AboutUs = lazy(() => import("./components/about"));
const RepoDetails = lazy(() => import("./components/repoDetail"));

export const appRoutes = [
    {
        path: "/",
        component: Home,
        requiresAuth: false
    },
    {
        path: "/users",
        component: Users,
        requiresAuth: true
    },
    {
        path: "/search",
        component: SearchUser,
        requiresAuth: false
    },
    {
        path: "/login",
        component: Login,
        requiresAuth: false
    },
    {
        path: "/authProfile",
        component: AuthProfile,
        requiresAuth: true
    },
    {
        path: "/users/user/:username",
        component: UserProfile,
        requiresAuth: false
    },
    {
        path: "/about",
        component: AboutUs,
        requiresAuth: false
    },
    {
        path: "/repoDetail/:reponame/:username",
        component: RepoDetails,
        requiresAuth: false
    },
    {
        path: "*",
        component: NotFound
    }
]