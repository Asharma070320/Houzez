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

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <RouterConfig />
      </Router>
    </AuthProvider>
  );
};

export default App;
