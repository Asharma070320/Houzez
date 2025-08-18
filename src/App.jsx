import { BrowserRouter as Router } from "react-router";
import { AuthProvider } from "./contexts/AuthContext";
import RouterConfig from "./routes/RouterConfig";
import CategoryContext from "./contexts/CategoryContext";
import { Toaster } from "react-hot-toast";


const App = () => {
  return (
    <AuthProvider>
      <CategoryContext>
        {/*<CompaniesContext>
          <MaterialContextProvider>
            <ActivityContext>
              <ChecklistContextProvider>
                <PreventionContext>
                  <FloorLayoutContextProvider>
                    <PropertyProvider> */}
        <RouterConfig />
        {/* </PropertyProvider>
                  </FloorLayoutContextProvider>
                </PreventionContext>
              </ChecklistContextProvider>
            </ActivityContext>
          </MaterialContextProvider>
        </CompaniesContext> */}
      </CategoryContext>
      <Toaster />
    </AuthProvider>
  );
};

export default App;
