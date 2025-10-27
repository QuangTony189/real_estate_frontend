import {
    RouterProvider,
    createRouter,
    createRootRoute,
    createRoute,
    Outlet,
    redirect,
} from "@tanstack/react-router";
import { AuthProvider } from "./context/AuthContext";
import Home from "./pages/Home";
import Login from "./pages/Login";

// Create root route
const rootRoute = createRootRoute({
    component: () => (
        <AuthProvider>
            <Outlet />
        </AuthProvider>
    ),
});

// Create index route (protected)
const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    beforeLoad: () => {
        const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
        if (!isLoggedIn) {
            throw redirect({
                to: "/login",
            });
        }
    },
    component: Home,
});

// Create login route
const loginRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/login",
    component: Login,
});

// Create route tree
const routeTree = rootRoute.addChildren([indexRoute, loginRoute]);

// Create router instance
const router = createRouter({
    routeTree,
    defaultPreload: "intent",
});

// Register router for type safety
declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router;
    }
}

function App() {
    return <RouterProvider router={router} />;
}

export default App;
