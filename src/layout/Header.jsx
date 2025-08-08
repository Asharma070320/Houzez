// import { useAuth } from '../../src/contexts/AuthContext';

// const Header = () => {
//   const { user, logout } = useAuth();

//   return (
//     <header className="bg-gray-800 text-white shadow-md">
//       <div className="container mx-auto px-4 py-3 flex justify-between items-center">
//         <h1 className="text-xl font-bold">My App</h1>
//         <div className="flex items-center space-x-4">
//           {user && (
//             <span className="text-sm">Welcome, {user.name}</span>
//           )}
//           <button
//             onClick={logout}
//             className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm transition-colors"
//           >
//             Logout
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;

import { Menu } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

const Header = ({ onSidebarToggle, currentSection }) => {
  const { user } = useAuth();

  return (
    <header className="bg-white shadow-sm border-b px-4 lg:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onSidebarToggle}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900 capitalize">
              {currentSection?.replace("-", " ") || "Dashboard"}
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              user?.role === "super_admin"
                ? "bg-purple-100 text-purple-800"
                : "bg-blue-100 text-blue-800"
            }`}
          >
            {user?.role?.replace("_", " ").toUpperCase() || "USER"}
          </div>
          {user && (
            <span className="text-sm text-gray-600 hidden sm:block">
              {user.name || user.email}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
