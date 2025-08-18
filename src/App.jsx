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
import RootCauseContext from "./contexts/RootCauseContext";

const App = () => {
  return (
    <AuthProvider>
      <CategoryContext>
        <CompaniesContext>
          <MaterialContextProvider>
            <ActivityContext>
           <RootCauseContext>
              <ChecklistContextProvider>
                {" "}
                <PreventionContext>
                  <FloorLayoutContextProvider>
                    <PropertyProvider>
                      <RouterConfig />
                    </PropertyProvider>
                  </FloorLayoutContextProvider>
                </PreventionContext>
              </ChecklistContextProvider>
            </RootCauseContext>
            </ActivityContext>
          </MaterialContextProvider>
        </CompaniesContext>
      </CategoryContext>
      <Toaster />
    </AuthProvider>
  );
};

export default App;
