import { BrowserRouter as Router } from "react-router";
import { AuthProvider } from "./contexts/AuthContext";
import RouterConfig from "./routes/RouterConfig";
import CategoryContext from "./contexts/CategoryContext";
import { Toaster } from "react-hot-toast";
import PropertyProvider from "./contexts/PropertyContext";
import FloorLayoutContextProvider from "./contexts/FloorLayoutContext";
import ActivityContext from "./contexts/ActivityContext";
import CompaniesContext from "./contexts/CompaniesContext";
import MaterialContextProvider, {
  MaterialContext,
} from "./contexts/MaterialContext";
import PreventionContext from "./contexts/PreventionContext";
import ChecklistContextProvider from "./contexts/ChecklistContext";
import DefectContextProvider, {
  DefectContext,
} from "./contexts/DefectsContext";

const App = () => {
  return (
    <AuthProvider>
      <CategoryContext>
        <CompaniesContext>
          <MaterialContextProvider>
            <ActivityContext>
              <ChecklistContextProvider>
                <DefectContextProvider>
                  <PreventionContext>
                    <FloorLayoutContextProvider>
                      <PropertyProvider>
                        <RouterConfig />
                      </PropertyProvider>
                    </FloorLayoutContextProvider>
                  </PreventionContext>
                </DefectContextProvider>
              </ChecklistContextProvider>
            </ActivityContext>
          </MaterialContextProvider>
        </CompaniesContext>
      </CategoryContext>
      <Toaster />
    </AuthProvider>
  );
};

export default App;
