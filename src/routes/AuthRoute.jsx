// import { Navigate, useLocation } from 'react-router';
// import { useAuth } from '../contexts/AuthContext';

// const AuthRoute = ({ children }) => {
//   const { isAuthenticated, loading } = useAuth();
//   const location = useLocation();

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   if (isAuthenticated) {
//     // Redirect to home page or wherever you want authenticated users to go
//     return <Navigate to="/" state={{ from: location }} replace />;
//   }

//   return children;
// };

// export default AuthRoute;

import { Navigate, useLocation } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { ROUTES } from "../constants/routes";

const AuthRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    // Redirect to dashboard if already authenticated
    return (
      <Navigate
        to={ROUTES.PRIVATE.DASHBOARD}
        state={{ from: location }}
        replace
      />
    );
  }

  return children;
};

export default AuthRoute;
