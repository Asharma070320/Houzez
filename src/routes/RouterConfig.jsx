import { Routes, Route, Navigate } from "react-router";

import Layout from "../layout/Layout";

import ProtectedRoute from "./ProtectedRoute";

import AuthRoute from "./AuthRoute";

import SignIn from "../pages/Auth/SignIn";

import Dashboard from "../pages/Dashboard/AdminDashboard/Dashboard";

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

import DefectContextProvider from "../contexts/DefectsContext";

import RootCauseContext from "../contexts/RootCauseContext";

import RootCause from "../pages/RootCause/RootCause";

import ReportContext from "../contexts/ReportContext";

import Socm from "../Components/ReportPages/SOCM/Socm";

import Mar from "../Components/ReportPages/MAR/Mar";

import Mir from "../Components/ReportPages/MIR/Mir";

import Wms from "../Components/ReportPages/WMS/Wms";

import Ncr from "../Components/ReportPages/NCR/Ncr";

import Wir from "../Components/ReportPages/WIR/Wir";

import SocmDetail from "../Components/ReportPages/SOCM/SocmDetails";

import SocmContextProvider, {
  SocmContext,
} from "../Components/ReportPages/SOCM/SocmContext";

import Qms from "../pages/Report/Report";

import Report from "../pages/Report/Report";

import MirContextProvider from "../Components/ReportPages/MIR/MirContext";

import MirDetail from "../Components/ReportPages/MIR/MirDetails";

import SOPS_ITP_MS from "../pages/SOPS_ITP_MS/SOPS_ITP_MS";

import SopsItpMsContext from "../contexts/SopsItpMsContext";

import WirContextProvider from "../Components/ReportPages/WIR/WirContext";

import WirDetail from "../Components/ReportPages/WIR/WirDetails";

import { ConditionalWrapper } from "./ConditionalWrapper";

import Users from "../pages/Users/Users";

import UserContext, { UserUserContext } from "../contexts/UserContext";

import PredictiveDictionary from "../pages/PredictiveDictionary/PredictiveDictionary";

import PredictiveDictionaryContext from "../contexts/PredictiveDictionaryContext";

import NcrContextProvider from "../Components/ReportPages/NCR/NcrContext";

import NcrDetails from "../Components/ReportPages/NCR/NcrDetails";

import ProjectDashboard from "../pages/ProjectDashboard/ProjectDashboard";

import MarContextProvider from "../Components/ReportPages/MAR/MarContext";

import Learning from "../Components/ReportPages/LEARNING/Learning";

import LearningContextProvider from "../Components/ReportPages/LEARNING/LearningContext";

import Concrete from "../Components/ReportPages/CONCRETE/Concrete";

import ConcreteContextProvider from "../Components/ReportPages/CONCRETE/ConcreteContext";

import GoodPracticeContextProvider from "../Components/ReportPages/GOODPRACTICES/GoodPracticeContext";

import GoodPractice from "../Components/ReportPages/GOODPRACTICES/GoodPractice";

import QualityIssue from "../Components/ReportPages/QUALITYISSUE/QualityIssue";

import QualityIssueContextProvider from "../Components/ReportPages/QUALITYISSUE/QualityIssueContext";

import Settings from "../pages/Settings/Settings";

import Setting from "../pages/Settings/Settings";

import SettingContext from "../contexts/SettingContext";

import ProjectDashboardContext from "../contexts/ProjectDashboardContext";

import ProjectConfigProvider from "../contexts/ProjectConfigContext";

import ProjectDashboardProvider from "../contexts/ProjectDashboardContext";

import Training from "../Components/ReportPages/TRAININGRECORDS/Training";

import { useAuth } from "../contexts/AuthContext";

import ClientDashboard from "../pages/Dashboard/ClientDashboard/ClientDashboard";

import { DashboardProvider } from "../contexts/DashboardContext";

import GetInTouch from "../pages/Get-In-Touch/GetInTouch";

import GetInTouchContext from "../contexts/GetInTouchContext";

import TrainingContextProvider from "../Components/ReportPages/TRAININGRECORDS/TrainingContext";

import Faq from "../pages/FAQ/Faq";

import FaqContext from "../contexts/FaqContext";

import AboutUs from "../pages/AboutUs/AboutUs";

import AnalyticsDashboard from "../pages/Report/AnalyticsDashboard";

import AboutUsContext from "../contexts/AboutUsContext";

import AnalyticsDashboardContextProvider, {
  AnalyticsDashboardContext,
} from "../contexts/AnalyticsDashboardContext";

import ProjectAssessmentDashboard from "../pages/Report/ProjectAssessmentDashboard";

import EmailCenter from "../pages/EmailCenter/EmailCenter";

import ProjectAssessmentProvider from "../contexts/ProjectAssessmentContext";
import Checklists from "../Components/ReportPages/CHECKLISTS/Checklists";
import ProjectMilestone from "../pages/ProjectMilestone/ProjectMilestone";
import MilestoneContextProvider from "../contexts/ProjectMilestoneContext";
import ClientChecklistsContext from "../contexts/ClientChecklistsContext";
import Conquas from "../pages/Conquas/Conquas";
import ConquasContext from "../contexts/ConquasContext";
const RouterConfig = () => {
  const { user } = useAuth();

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
        {user?.role === "clientadmin" || !user?.role ? (
          <Route
            path={ROUTES.PRIVATE.DASHBOARD}
            element={
              <ProtectedRoute>
                <DashboardProvider>
                  <ClientDashboard />
                </DashboardProvider>
              </ProtectedRoute>
            }
          />
        ) : (
          <Route
            path={ROUTES.PRIVATE.DASHBOARD}
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        )}

        <Route
          path={ROUTES.PRIVATE.DASHBOARD}
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.PROJECT_DASHBOARD}
          element={
            <ProtectedRoute>
              <ProjectDashboardProvider>
                <ProjectDashboard />
              </ProjectDashboardProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.SETTINGS}
          element={
            <ProtectedRoute>
              <SettingContext>
                <Setting />
              </SettingContext>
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
          path={ROUTES.PRIVATE.QMS}
          element={
            <ProtectedRoute>
              <ReportContext>
                <Report />
              </ReportContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_SOCM}
          element={
            <ProtectedRoute>
              <SocmContextProvider>
                <Socm />
              </SocmContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.SOPS_ITP_MS}
          element={
            <ProtectedRoute>
              <SopsItpMsContext>
                <SOPS_ITP_MS />
              </SopsItpMsContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_SOCM_SOCMDETAILS}
          element={
            <ProtectedRoute>
              <SocmContextProvider>
                <SocmDetail />
              </SocmContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_SOCM_SOCM_EDIT}
          element={
            <ProtectedRoute>
              {/* <SocmContext> */}

              <div>SOCM EDIT</div>

              {/* </SocmContext> */}
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_MAR}
          element={
            <ProtectedRoute>
              <MarContextProvider>
                <Mar />
              </MarContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_MIR}
          element={
            <ProtectedRoute>
              <MirContextProvider>
                <Mir />
              </MirContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_MIR_MIRDETAILS}
          element={
            <ProtectedRoute>
              <MirContextProvider>
                <MirDetail />
              </MirContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_WMS}
          element={
            <ProtectedRoute>
              <ReportContext>
                <Wms />
              </ReportContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.SOPS_ITP_MS}
          element={
            <ProtectedRoute>
              <SopsItpMsContext>
                {/* <ActivityContext> */}

                <SOPS_ITP_MS />

                {/* </ActivityContext> */}
              </SopsItpMsContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_NCR}
          element={
            <ProtectedRoute>
              <NcrContextProvider>
                <Ncr />
              </NcrContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_NCR_NCRDETAILS}
          element={
            <ProtectedRoute>
              <NcrContextProvider>
                <NcrDetails />
              </NcrContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_WIR}
          element={
            <ProtectedRoute>
              <WirContextProvider>
                <Wir />
              </WirContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_MIR_WIRDETAILS}
          element={
            <ProtectedRoute>
              <WirContextProvider>
                <WirDetail />
              </WirContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_LEARNING}
          element={
            <ProtectedRoute>
              <LearningContextProvider>
                <Learning />
              </LearningContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_CONCRETE}
          element={
            <ProtectedRoute>
              <ConcreteContextProvider>
                <Concrete />
              </ConcreteContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_GOODPRACTICES}
          element={
            <ProtectedRoute>
              <GoodPracticeContextProvider>
                <GoodPractice />
              </GoodPracticeContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_QUALITYISSUE}
          element={
            <ProtectedRoute>
              <QualityIssueContextProvider>
                <QualityIssue />
              </QualityIssueContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.REPORT_TRAININGRECORDS}
          element={
            <ProtectedRoute>
              <TrainingContextProvider>
                <Training />
              </TrainingContextProvider>
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.PRIVATE.REPORT_CHECKLISTS}
          element={
            <ProtectedRoute>
              <ClientChecklistsContext>
                <Checklists />
              </ClientChecklistsContext>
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
                <ConditionalWrapper>
                  <Projects />
                </ConditionalWrapper>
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
              <ConditionalWrapper>
                <ProjectConfigProvider>
                  <PropertyProvider>
                    <ProjectPageLayoutWrapper />
                  </PropertyProvider>
                </ProjectConfigProvider>
              </ConditionalWrapper>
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
          path={ROUTES.PRIVATE.PROJECT_MILESTONE}
          element={
            <ProtectedRoute>
              <MilestoneContextProvider>
                <ProjectMilestone />
              </MilestoneContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.CONQUAS}
          element={
            <ProtectedRoute>
              <ConquasContext>
                <Conquas />
              </ConquasContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={`${ROUTES.PRIVATE.MANAGE_CHECKLIST}/:id`}
          element={
            <ProtectedRoute>
              <FormBuilderPage />
            </ProtectedRoute>
          }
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
              <PreventionContext>
                <Prevention />
              </PreventionContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.USERS}
          element={
            <ProtectedRoute>
              <UserContext>
                <Users />
              </UserContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.ROOT_CAUSE}
          element={
            <ProtectedRoute>
              <RootCauseContext>
                <RootCause />
              </RootCauseContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.DICTIONARY}
          element={
            <ProtectedRoute>
              <PredictiveDictionaryContext>
                <PredictiveDictionary />
              </PredictiveDictionaryContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.GET_IN_TOUCH}
          element={
            <ProtectedRoute>
              <GetInTouchContext>
                <GetInTouch />
              </GetInTouchContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.FAQ}
          element={
            <ProtectedRoute>
              <FaqContext>
                <Faq />
              </FaqContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.EMAIL_CENTER}
          element={
            <ProtectedRoute>
              <EmailCenter />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.ABOUT_US}
          element={
            <ProtectedRoute>
              <AboutUsContext>
                <AboutUs />
              </AboutUsContext>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.ANALYTICS_DASHBOARD}
          element={
            <ProtectedRoute>
              <AnalyticsDashboardContextProvider>
                <AnalyticsDashboard />
              </AnalyticsDashboardContextProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.PRIVATE.PROJECT_ASSESSMENT_DASHBOARD}
          element={
            <ProtectedRoute>
              <ProjectAssessmentProvider>
                <ProjectAssessmentDashboard />
              </ProjectAssessmentProvider>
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
