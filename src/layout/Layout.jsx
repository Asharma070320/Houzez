// // import { Outlet } from 'react-router';
// // import { useAuth } from '../contexts/AuthContext';
// // import Header from './Header';
// // import Sidebar from './Sidebar';

// // const Layout = () => {
// //   const { isAuthenticated } = useAuth();

// //   return (
// //     <div className="flex flex-col h-screen bg-gray-50">
// //       {isAuthenticated && <Header />}
// //       <div className="flex flex-1 overflow-hidden">
// //         {isAuthenticated && <Sidebar />}
// //         <main className="flex-1 overflow-y-auto p-4">
// //           <Outlet />
// //         </main>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Layout;

// import { useState } from "react";
// import { Outlet, useLocation } from "react-router";
// import { useAuth } from "../contexts/AuthContext";
// import Header from "./Header";
// import Sidebar from "./Sidebar";

// const Layout = () => {
//   const { isAuthenticated } = useAuth();
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const location = useLocation();

//   // Extract current section from pathname
//   const currentSection = location.pathname.split("/")[1] || "dashboard";

//   return (
//     <div className="flex h-screen bg-gray-50 overflow-y-hidden">
//       {isAuthenticated && (
//         <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
//       )}

//       <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
//         {isAuthenticated && (
//           <Header
//             onSidebarToggle={() => setSidebarOpen(true)}
//             currentSection={currentSection}
//           />
//         )}

//         <main className="flex-1 overflow-auto p-4 lg:p-6">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Layout;
import { useState } from "react";
import { Outlet, useLocation } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import Header from "./Header";
import Sidebar from "./Sidebar";

const Layout = () => {
  const { isAuthenticated } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Extract current section from pathname
  const currentSection = location.pathname.split("/")[1] || "dashboard";

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {isAuthenticated && (
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      )}

      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
        {isAuthenticated && (
          <Header
            onSidebarToggle={() => setSidebarOpen(true)}
            currentSection={currentSection}
          />
        )}

        {/* Main content area - scrollable */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
