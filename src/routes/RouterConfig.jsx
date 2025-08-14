// import { Routes, Route, Navigate } from "react-router";
// import Layout from "../../src/layout/Layout";
// import ProtectedRoute from "./ProtectedRoute";
// import SignIn from "../pages/Auth/SignIn";
// import Dashboard from "../pages/Auth/Dashboard/Dashboard";
// import AuthRoute from "./AuthRoute";
// import NotFound from "../pages/Auth/NotFound/NotFound";
// import { ROUTES } from "../constent/routes";

// const RouterConfig = () => {
//   return (
//     <Routes>
//       <Route
//         path={ROUTES.PUBLIC.SIGN_IN}
//         element={
//           <AuthRoute>
//             <SignIn />
//           </AuthRoute>
//         }
//       />
//       <Route element={<Layout />}>
//         <Route
//           path={ROUTES.PRIVATE.DASHBOARD}
//           element={
//             <ProtectedRoute>
//               <Dashboard />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/"
//           element={
//             // <ProtectedRoute>
//             <Navigate to={ROUTES.PRIVATE.DASHBOARD} replace />
//             // </ProtectedRoute>
//           }
//         />
//       </Route>

//       <Route
//         path="*"
//         element={
//           <ProtectedRoute>
//             <NotFound />
//           </ProtectedRoute>
//         }
//       />
//     </Routes>
//   );
// };

// export default RouterConfig;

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
import CategoryContext from "../contexts/CategoryContext";
import MaterialContextProvider from "../contexts/MaterialContext";
import DefectContextProvider from "../contexts/DefectsContext";
import FloorLayoutContextProvider from "../contexts/FloorLayoutContext";
import ActivityContext from "../contexts/ActivityContext";
import ChecklistContextProvider from "../contexts/ChecklistContext";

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
              <CategoryContext>
                <MainCategories />
              </CategoryContext>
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
              <Companies />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.PROJECTS}
          element={
            <ProtectedRoute>
              <Projects />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.FLOORLAYOUT}
          element={
            <ProtectedRoute>
              <FloorLayoutContextProvider>
                <FloorLayouts />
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
              <DefectContextProvider>
                <Defect />
              </DefectContextProvider>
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
