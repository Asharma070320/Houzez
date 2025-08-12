import { BrowserRouter as Router } from "react-router";
import { AuthProvider } from "./contexts/AuthContext";
import RouterConfig from "./routes/RouterConfig";
import CategoryContext from "./contexts/CategoryContext";
import { Toaster } from "react-hot-toast";
import CompaniesContext from "./contexts/CompaniesContext";
import MaterialContextProvider, { MaterialContext } from "./contexts/MaterialContext";

const App = () => {
  return (
    <AuthProvider>
      <CategoryContext>
        <CompaniesContext>
          <MaterialContextProvider>
        <Router>
          <RouterConfig />
        </Router>
        </MaterialContextProvider>
        </CompaniesContext>
      </CategoryContext>
      <Toaster />
    </AuthProvider>
  );
};

export default App;
