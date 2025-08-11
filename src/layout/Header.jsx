// // import { useAuth } from '../../src/contexts/AuthContext';

// // const Header = () => {
// //   const { user, logout } = useAuth();

// //   return (
// //     <header className="bg-gray-800 text-white shadow-md">
// //       <div className="container mx-auto px-4 py-3 flex justify-between items-center">
// //         <h1 className="text-xl font-bold">My App</h1>
// //         <div className="flex items-center space-x-4">
// //           {user && (
// //             <span className="text-sm">Welcome, {user.name}</span>
// //           )}
// //           <button
// //             onClick={logout}
// //             className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm transition-colors"
// //           >
// //             Logout
// //           </button>
// //         </div>
// //       </div>
// //     </header>
// //   );
// // };

// // export default Header;

// import { Menu } from "lucide-react";
// import { useAuth } from "../contexts/AuthContext";

// const Header = ({ onSidebarToggle, currentSection }) => {
//   const { user } = useAuth();

//   return (
//     <header className="bg-white shadow-sm border-b px-4 lg:px-6 py-4">
//       <div className="flex items-center justify-between">
//         <div className="flex items-center space-x-4">
//           <button
//             onClick={onSidebarToggle}
//             className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
//           >
//             <Menu className="w-6 h-6" />
//           </button>
//           <div>
//             <h1 className="text-xl font-semibold text-gray-900 capitalize">
//               {currentSection?.replace("-", " ") || "Dashboard"}
//             </h1>
//           </div>
//         </div>

//         <div className="flex items-center space-x-4">
//           <div
//             className={`px-3 py-1 rounded-full text-xs font-medium ${
//               user?.role === "super_admin"
//                 ? "bg-purple-100 text-purple-800"
//                 : "bg-blue-100 text-blue-800"
//             }`}
//           >
//             {user?.role?.replace("_", " ").toUpperCase() || "USER"}
//           </div>
//           {user && (
//             <span className="text-sm text-gray-600 hidden sm:block">
//               {user.name || user.email}
//             </span>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;

import { Menu, User, ChevronDown } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useState, useRef, useEffect } from "react";

const Header = ({ onSidebarToggle, currentSection }) => {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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
            <h1 className="text-3xl font-bold text-red-500  capitalize">
              {currentSection?.replace("-", " ") || "Dashboard"}
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* User Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${
                  user?.role === "super_admin" ? "bg-red-500" : "bg-red-400"
                }`}
              >
                {user?.name?.charAt(0) || user?.email?.charAt(0) || "U"}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-gray-900">
                  {user?.name || user?.email}
                </p>
                <p className="text-xs text-gray-500 capitalize">
                  {user?.role?.replace("_", " ") || "User"}
                </p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border py-1 z-50">
                <div className="px-4 py-3 border-b">
                  <p className="text-sm font-medium text-gray-900">
                    {user?.name || user?.email}
                  </p>
                  <p className="text-xs text-gray-500 capitalize">
                    {user?.role?.replace("_", " ") || "User"}
                  </p>
                </div>

                <button
                  onClick={() => {
                    // Handle profile click
                    setDropdownOpen(false);
                    console.log("Navigate to profile");
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                >
                  <User className="w-4 h-4" />
                  <span>View Profile</span>
                </button>

                <hr className="my-1" />

                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    logout();
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
