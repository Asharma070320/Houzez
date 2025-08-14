import { Routes, Route, Navigate } from "react-router";
import Layout from "../layout/Layout";
import ProtectedRoute from "./ProtectedRoute";
import AuthRoute from "./AuthRoute";
import SignIn from "../pages/Auth/SignIn";
import Dashboard from "../pages/Dashboard/Dashboard";
import MainCategories from "../pages/MainCategories/MainCategories";
import SubCategories from "../pages/SubCategories/SubCategories";
import Companies from "../pages/Companies/Companies";
import Projects from "../pages/Projects/Projects";
import Materials from "../pages/Materials/Materials";
import Forms from "../pages/Forms/Forms";
import NotFound from "../pages/NotFound/NotFound";
import { ROUTES } from "../constants/routes";
import FormBuilderPage from "../pages/Forms/FormBuilderPage";
import FloorLayouts from "../pages/FloorLayout/FloorLayouts";
import Activities from "../pages/Activity/Activities";
import Defect from "../pages/Defect/Defect";
import RootCause from "../pages/RootCause/RootCause";
import Prevention from "../pages/Prevention/Prevention";
import ProjectPageLayoutWrapper from "../pages/Projects/components/ProjectPageLayoutWrapper";
import CategoryContext from "../contexts/CategoryContext";
import CompaniesContext from "../contexts/CompaniesContext";
import MaterialContextProvider from "../contexts/MaterialContext";
import ActivityContext from "../contexts/ActivityContext";
import FloorLayoutContextProvider from "../contexts/FloorLayoutContext";
import PropertyProvider from "../contexts/PropertyContext";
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
          path={ROUTES.PRIVATE.MAIN_CATEGORY}
          element={
            <ProtectedRoute>
              {/* <CategoryContext> */}
              <MainCategories />
              {/* </CategoryContext> */}
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.SUB_CATEGORY}
          element={
            <ProtectedRoute>
              {/* <CategoryContext> */}
              <SubCategories />
              {/* </CategoryContext> */}
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.COMPANY}
          element={
            <ProtectedRoute>
              {/* <CompaniesContext> */}
              <Companies />
              {/* </CompaniesContext> */}
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.PROJECTS}
          element={
            <ProtectedRoute>
              {/* <PropertyProvider> */}
              <Projects />
              {/* </PropertyProvider> */}
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.PROJECT_DETAILS}
          element={
            <ProtectedRoute>
              {/* <PropertyProvider> */}
              <Navigate to="property-details" replace />
              {/* </PropertyProvider> */}
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.PROJECT_TAB}
          element={
            <ProtectedRoute>
              {/* <PropertyProvider> */}
              <ProjectPageLayoutWrapper />
              {/* </PropertyProvider> */}
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.FLOORLAYOUT}
          element={
            <ProtectedRoute>
              {/* <FloorLayoutContextProvider> */}
              <FloorLayouts />
              {/* </FloorLayoutContextProvider> */}
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.ACTIVITY}
          element={
            <ProtectedRoute>
              {/* <ActivityContext> */}
              <Activities />
              {/* </ActivityContext> */}
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.ROOT_CAUSE}
          element={
            <ProtectedRoute>
              <RootCause />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.MATERIALS}
          element={
            <ProtectedRoute>
              {/* <MaterialContextProvider> */}
              <Materials />
              {/* </MaterialContextProvider> */}
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.FORMS}
          element={
            <ProtectedRoute>
              
              <Forms />
            </ProtectedRoute>
          }
        />
        <Route
          path={`${ROUTES.PRIVATE.MANAGE_CHECKLIST}/:id`}
          element={<FormBuilderPage />}
        />
        <Route
          path={ROUTES.PRIVATE.MANAGE_CHECKLIST}
          element={
            <ProtectedRoute>
              <FormBuilderPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.DEFECTS}
          element={
            <ProtectedRoute>
              <Defect />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.PREVENTION}
          element={
            <ProtectedRoute>
              <Prevention />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.HOME}
          element={<Navigate to={ROUTES.PRIVATE.DASHBOARD} replace />}
        />
      </Route>

      <Route
        path={ROUTES.NOT_FOUND}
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
