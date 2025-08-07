import { Routes, Route, Navigate } from "react-router";
import Layout from "../../src/layout/Layout";
import ProtectedRoute from "./ProtectedRoute";
import SignIn from "../pages/Auth/SignIn";
import Dashboard from "../pages/Auth/Dashboard/Dashboard";
import AuthRoute from "./AuthRoute";
import NotFound from "../pages/Auth/NotFound/NotFound";
import { ROUTES } from "../constent/routes";

const RouterConfig = () => {
  return (
    <Routes>
      <Route
        path={ROUTES.PUBLIC.SIGN_IN}
        element={
          <AuthRoute>
            <SignIn />
          </AuthRoute>
        }
      />
      <Route element={<Layout />}>
        <Route
          path={ROUTES.PRIVATE.DASHBOARD}
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Navigate to={ROUTES.PRIVATE.DASHBOARD} replace />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route
        path="*"
        element={
          <ProtectedRoute>
            <NotFound />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default RouterConfig;
