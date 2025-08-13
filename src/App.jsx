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
import ChecklistContextProvider from "./contexts/ChecklistContext";

const App = () => {
  return (
    <AuthProvider>
      <CategoryContext>
        <MaterialContextProvider>
          <ChecklistContextProvider>
            <ActivityContext>
              <FloorLayoutContextProvider>
                <PropertyProvider>
                  <RouterConfig />
                </PropertyProvider>
              </FloorLayoutContextProvider>
            </ActivityContext>
          </ChecklistContextProvider>
        </MaterialContextProvider>
      </CategoryContext>
      <Toaster />
    </AuthProvider>
  );
};

export default App;
