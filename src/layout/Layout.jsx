import { useState } from "react";
import { Outlet, useLocation, useParams } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import Header from "./Header";
import Sidebar from "./Sidebar";

const Layout = () => {
  const { isAuthenticated } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { projectId } = useParams();

  // Extract current section from pathname
  const currentSection = location.pathname.split("/")[1] || "dashboard";

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {isAuthenticated && !location.pathname?.includes(`/dashboard/${projectId}`) && (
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
