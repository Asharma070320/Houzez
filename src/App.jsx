import { AuthProvider, useAuth } from "./contexts/AuthContext";
import RouterConfig from "./routes/RouterConfig";
import CategoryContext from "./contexts/CategoryContext";
import { Toaster } from "react-hot-toast";
const App = () => {
  const { user } = useAuth();
  console.log("userData role", user);

  return (
    <>
      {/* <CategoryContext>
        <RouterConfig />
      </CategoryContext>
      <Toaster /> */}
      {user?.role === "clientadmin" ? (
        <RouterConfig />
      ) : (
        <CategoryContext>
          <RouterConfig />
        </CategoryContext>
      )}
      <Toaster />
    </>
  );
};

export default App;
