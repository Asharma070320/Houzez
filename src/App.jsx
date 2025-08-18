import { AuthProvider } from "./contexts/AuthContext";
import RouterConfig from "./routes/RouterConfig";
import CategoryContext from "./contexts/CategoryContext";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <AuthProvider>
      <CategoryContext>
        <RouterConfig />
      </CategoryContext>
      <Toaster />
    </AuthProvider>
  );
};

export default App;
