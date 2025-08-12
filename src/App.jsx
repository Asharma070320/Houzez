// export default App;
import { BrowserRouter as Router } from "react-router";
import { AuthProvider } from "./contexts/AuthContext";
import RouterConfig from "./routes/RouterConfig";
import CategoryContext from "./contexts/CategoryContext";
import { Toaster } from "react-hot-toast";
import PropertyProvider from "./contexts/PropertyContext";
import FloorLayoutContextProvider from "./contexts/FloorLayoutContext";
import ActivityContext from "./contexts/ActivityContext";

const App = () => {
  return (
    <AuthProvider>
      <CategoryContext>
        <ActivityContext>
          <FloorLayoutContextProvider>
            <PropertyProvider>
              <Router>
                <RouterConfig />
              </Router>
            </PropertyProvider>
          </FloorLayoutContextProvider>
        </ActivityContext>
      </CategoryContext>
      <Toaster />
    </AuthProvider>
  );
};

export default App;
