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

import ProjectPageLayoutWrapper from "../pages/Projects/components/ProjectPageLayoutWrapper";
import Prevention from "../pages/Prevention/Prevention";
import CompaniesContext from "../contexts/CompaniesContext";
import ActivityContext from "../contexts/ActivityContext";
import MaterialContextProvider from "../contexts/MaterialContext";
import ChecklistContextProvider from "../contexts/ChecklistContext";
import PreventionContext from "../contexts/PreventionContext";
import FloorLayoutContextProvider from "../contexts/FloorLayoutContext";
import PropertyProvider from "../contexts/PropertyContext";
import CategoryContext from "../contexts/CategoryContext";
import ProjectConfigProvider, {
  ProjectConfigContext,
} from "../contexts/ProjectConfigContext";
import DefectContextProvider from "../contexts/DefectsContext";
import RootCauseContext from "../contexts/RootCauseContext";
import RootCause from "../pages/RootCause/RootCause";
import Report from "../pages/Report/Report";
import ReportContext, { UserReportContext } from "../contexts/ReportContext";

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
              <MainCategories />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.REPORT}
          element={
            <ProtectedRoute>
              <UserReportContext>
              <Report />
              </UserReportContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.SUB_CATEGORY}
          element={
            <ProtectedRoute>
              <SubCategories />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.COMPANY}
          element={
            <ProtectedRoute>
              <CompaniesContext>
                <Companies />
              </CompaniesContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.PROJECTS}
          element={
            <ProtectedRoute>
              <PropertyProvider>
                <Projects />
              </PropertyProvider>
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.PROJECT_DETAILS}
          element={
            <ProtectedRoute>
              <Navigate to="property-details" replace />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.PROJECT_TAB}
          element={
            <ProtectedRoute>
              <ProjectConfigProvider>
                <PropertyProvider>
                  <ProjectPageLayoutWrapper />
                </PropertyProvider>
              </ProjectConfigProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.PROJECT_CONFIG}
          element={
            <ProtectedRoute>
              <ProjectConfigProvider>
                <PropertyProvider>
                  <ProjectPageLayoutWrapper />
                </PropertyProvider>
              </ProjectConfigProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.FLOORLAYOUT}
          element={
            <ProtectedRoute>
              <FloorLayoutContextProvider>
                <ChecklistContextProvider>
                <FloorLayouts />
                </ChecklistContextProvider>
              </FloorLayoutContextProvider>
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.ACTIVITY}
          element={
            <ProtectedRoute>
              <ActivityContext>
                <Activities />
              </ActivityContext>
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.MATERIALS}
          element={
            <ProtectedRoute>
              <MaterialContextProvider>
                <Materials />
              </MaterialContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.FORMS}
          element={
            <ProtectedRoute>
              <ChecklistContextProvider>
                <Forms />
              </ChecklistContextProvider>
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
              <ActivityContext>
                <DefectContextProvider>
                  <Defect />
                </DefectContextProvider>
              </ActivityContext>
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.PREVENTION}
          element={
            <ProtectedRoute>
              <ActivityContext>
                <ChecklistContextProvider>
                  <PreventionContext>
                    <Prevention />
                  </PreventionContext>
                </ChecklistContextProvider>
              </ActivityContext>
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.ROOT_CAUSE}
          element={
            <ProtectedRoute>
              <ActivityContext>
                <RootCauseContext>
                  <RootCause />
                </RootCauseContext>
              </ActivityContext>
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
