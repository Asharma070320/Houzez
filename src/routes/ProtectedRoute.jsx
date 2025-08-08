// import { Navigate, useLocation } from "react-router";
// import { useAuth } from "../contexts/AuthContext";
// import { ROUTES } from "../constent/routes";

// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated, loading } = useAuth();
//   const location = useLocation();

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   return isAuthenticated ? (
//     children
//   ) : (
//     <Navigate to={ROUTES.PUBLIC.SIGN_IN} state={{ from: location }} replace />
//   );
// };

// export default ProtectedRoute;

import { Navigate, useLocation } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { ROUTES } from "../constants/routes";
import { Building2 } from "lucide-react";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Building2 className="w-8 h-8 text-blue-600" />
          </div>
          <div className="text-lg font-medium text-gray-900">
            Loading Houzez Admin...
          </div>
        </div>
      </div>
    );
  }

  return isAuthenticated ? (
    children
  ) : (
    <Navigate to={ROUTES.PUBLIC.SIGN_IN} state={{ from: location }} replace />
  );
};

export default ProtectedRoute;
