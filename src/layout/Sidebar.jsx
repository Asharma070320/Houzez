// // import { NavLink } from 'react-router';
// // import { ROUTES } from '../constent/routes';

// // const Sidebar = () => {
// //   return (
// //     <nav className="w-56 bg-white shadow-md p-4 hidden md:block">
// //       <ul className="space-y-2">
// //         <li>
// //           <NavLink
// //             to={ROUTES.PRIVATE.DASHBOARD}
// //             className={({ isActive }) =>
// //               `block px-4 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`
// //             }
// //           >
// //             Dashboard
// //           </NavLink>
// //         </li>
// //         <li>
// //           <NavLink
// //             to="/profile"
// //             className={({ isActive }) =>
// //               `block px-4 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`
// //             }
// //           >
// //             Profile
// //           </NavLink>
// //         </li>
// //         <li>
// //           <NavLink
// //             to="/settings"
// //             className={({ isActive }) =>
// //               `block px-4 py-2 rounded ${isActive ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`
// //             }
// //           >
// //             Settings
// //           </NavLink>
// //         </li>
// //       </ul>
// //     </nav>
// //   );
// // };

// // export default Sidebar;

// import { NavLink } from "react-router";
// import { useAuth } from "../contexts/AuthContext";
// import { getNavItems } from "../constants/routes";
// import {
//   BarChart3,
//   Building2,
//   ClipboardCheck,
//   ClipboardList,
//   CreditCard,
//   FileBarChart,
//   FileText,
//   FolderTree,
//   GraduationCap,
//   Layers3,
//   LogOut,
//   Mail,
//   MapPin,
//   Megaphone,
//   Package,
//   Search,
//   Settings,
//   ShieldCheck,
//   Users,
//   Users2,
//   X,
//   AlertCircle,
//   Book,
// } from "lucide-react";

// // Icon mapping
// const iconMap = {
//   BarChart3,
//   FolderTree,
//   Layers3,
//   Building2,
//   ClipboardList,
//   Package,
//   Users,
// };

// const Sidebar = ({ isOpen, onClose }) => {
//   const { user, logout } = useAuth();
//   const navItems = getNavItems(user?.role);

//   return (
//     <>
//       {/* Mobile overlay */}
//       {isOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-40"
//           onClick={onClose}
//         />
//       )}

//       {/* Sidebar */}
//       <div
//         className={`fixed left-0 top-0 h-full w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50 lg:translate-x-0 ${
//           isOpen ? "translate-x-0" : "-translate-x-full"
//         } lg:static lg:shadow-none`}
//       >
//         <div className="flex items-center justify-between p-4 border-b">
//           <div className="flex items-center space-x-3">
//             <div className="bg-blue-100 w-10 h-10 rounded-lg flex items-center justify-center">
//               <Building2 className="w-6 h-6 text-blue-600" />
//             </div>
//             <div>
//               <h1 className="font-bold text-gray-900">Houzez</h1>
//               <p className="text-xs text-gray-500">Admin Panel</p>
//             </div>
//           </div>
//           <button
//             onClick={onClose}
//             className="lg:hidden p-1 rounded-lg hover:bg-gray-100"
//           >
//             <X className="w-5 h-5" />
//           </button>
//         </div>

//         <div className="p-4 border-b">
//           <div className="flex items-center space-x-3">
//             <div
//               className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${
//                 user?.role === "super_admin" ? "bg-purple-500" : "bg-blue-500"
//               }`}
//             >
//               {user?.name?.charAt(0) || user?.email?.charAt(0) || "U"}
//             </div>
//             <div className="flex-1 min-w-0">
//               <p className="text-sm font-medium text-gray-900 truncate">
//                 {user?.name || user?.email}
//               </p>
//               <p className="text-xs text-gray-500 capitalize">
//                 {user?.role?.replace("_", " ") || "User"}
//               </p>
//             </div>
//           </div>
//         </div>

//         <nav className="flex-1 p-4">
//           <ul className="space-y-2">
//             {navItems.map((item) => {
//               const Icon = iconMap[item.icon];

//               return (
//                 <li key={item.id}>
//                   <NavLink
//                     to={item.path}
//                     onClick={onClose}
//                     className={({ isActive }) =>
//                       `w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
//                         isActive
//                           ? "bg-blue-50 text-blue-700 border border-blue-200"
//                           : "text-gray-700 hover:bg-gray-50"
//                       }`
//                     }
//                   >
//                     {Icon && <Icon className="w-5 h-5" />}
//                     <span className="font-medium">{item.label}</span>
//                   </NavLink>
//                 </li>
//               );
//             })}
//           </ul>
//         </nav>

//         <div className="p-4 border-t">
//           <button
//             onClick={logout}
//             className="w-full flex items-center space-x-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
//           >
//             <LogOut className="w-5 h-5" />
//             <span className="font-medium">Logout</span>
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Sidebar;

import { NavLink } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { getNavItems } from "../constants/routes";
import {
  BarChart3,
  Building2,
  ClipboardCheck,
  ClipboardList,
  CreditCard,
  FileBarChart,
  FileText,
  FolderTree,
  GraduationCap,
  Layers3,
  LogOut,
  Mail,
  MapPin,
  Megaphone,
  Package,
  Search,
  Settings,
  ShieldCheck,
  Users,
  Users2,
  X,
  AlertCircle,
  Book,
} from "lucide-react";
import logo from "../assets/QMSLOGO.png";
// Icon mapping
const iconMap = {
  BarChart3,
  FolderTree,
  Layers3,
  Building2,
  ClipboardList,
  Package,
  Users,
  MapPin,
  AlertCircle,
  Book,
  CreditCard,
  FileText,
  ShieldCheck,
  Search,
  Megaphone,
  Settings,
  Users2,
  GraduationCap,
  Mail,
  FileBarChart,
  ClipboardCheck,
};

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navItems = getNavItems(user?.role);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:static lg:shadow-none flex flex-col`}
      >
        {/* Logo Section - Fixed at top */}
        <div className="p-4">
          <div className=" space-x-3">
            {/* Replace this div with your logo image */}
            <div className="w-full h-10 p- mt-2 rounded-lg flex items-center justify-cente">
              <img
                src={logo}
                alt="Houzez Logo"
                className="w-full object-cover"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "block";
                }}
              />
              <span className="font-bold text-gray-900 hidden">H</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 pb-4 mt-5">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const Icon = iconMap[item.icon];

              return (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        isActive
                          ? "bg-red-50 text-red-500 border border-red-200"
                          : "text-gray-500 hover:bg-gray-50"
                      }`
                    }
                  >
                    {Icon && <Icon className="w-5 h-5" />}
                    <span className="font-medium">{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Logout Button - Fixed at bottom */}
        <div className="p-2 border-t">
          <button
            onClick={logout}
            className="w-full flex items-center space-x-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
