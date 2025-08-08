// import { BrowserRouter as Router } from "react-router";
// import RouterConfig from "./routes/RouterConfig";

// const App = () => {

//   return (
//     <Router>
//       <RouterConfig />
//     </Router>
//   );
// };

// export default App;
import { BrowserRouter as Router } from "react-router";
import { AuthProvider } from "./contexts/AuthContext";
import RouterConfig from "./routes/RouterConfig";
import CategoryContext from "./contexts/CategoryContext";

const App = () => {
  return (
    <AuthProvider>
      <CategoryContext>
      <Router>
        <RouterConfig />
      </Router>
      </CategoryContext>
    </AuthProvider>
  );
};

export default App;
