import { AuthProvider, useAuth } from "./contexts/AuthContext";
import RouterConfig from "./routes/RouterConfig";
import CategoryContext from "./contexts/CategoryContext";
import { Toaster } from "react-hot-toast";
const App = () => {
  const { user } = useAuth();

  console.log({ user });

  return (
    // <AuthProvider>
    //   <CategoryContext>
    //     <RouterConfig />
    //   </CategoryContext>
    //   <Toaster />
    // </AuthProvider>
    <>
      {user?.role === "clientadmin" || !user?.role ? (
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
