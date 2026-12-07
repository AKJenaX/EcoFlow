import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, RouterProvider, Outlet } from "react-router-dom";
import "./styles.css";
import MainLayout from "./layouts/MainLayout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Bins from "./pages/Bins.jsx";
import RoutesPage from "./pages/Routes.jsx";
import Reports from "./pages/Reports.jsx";
import Fleet from "./pages/Fleet.jsx";
import MapPage from "./pages/MapPage.jsx";
import Login from "./pages/Login.jsx";
import Authority from "./pages/Authority.jsx";
import Register from "./pages/Register.jsx";
import { hasValidAccessToken } from "./services/api.js";

function ProtectedRoute() {
  if (!hasValidAccessToken()) return <Navigate to="/login" replace />;
  return <Outlet />;
}

const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <Navigate to="/dashboard" replace /> },
          { path: "dashboard", element: <Dashboard /> },
          { path: "bins", element: <Bins /> },
          { path: "routes", element: <RoutesPage /> },
          { path: "reports", element: <Reports /> },
          { path: "fleet", element: <Fleet /> },
          { path: "map", element: <MapPage /> },
          { path: "authority", element: <Authority /> }
        ]
      }
    ]
  }
]);

createRoot(document.getElementById("root")).render(<RouterProvider router={router} />);

// Register service worker (production only — avoids stale cache in dev)
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/serviceWorker.js')
      .then((reg) => console.log('[SW] Registered, scope:', reg.scope))
      .catch((err) => console.warn('[SW] Registration failed:', err));
  });
}
