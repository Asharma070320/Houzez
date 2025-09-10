import { useState } from "react";
import { Outlet, useLocation, useParams } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import Header from "./Header";
import Sidebar from "./Sidebar";

const Layout = () => {
  const { isAuthenticated, user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { projectId } = useParams();

  // Extract current section from pathname
  const currentSection = location.pathname.split("/")[1] || "dashboard";

  // Settings cards data
  const settingsCards = [
    {
      id: "settings",
      name: "Settings",
      // icon: "⚙️",
      color: "bg-white-100 text-black-700",
    },
    {
      id: "emailsection",
      name: "Email Section",
      // icon: "📧",
      color: "bg-white-100 text-black-700",
    },
    {
      id: "reportstyle",
      name: "Report Style",
      // icon: "📝",
      color: "bg-white-100 text-black-700",
    },
    {
      id: "broadcast",
      name: "Broadcast",
      // icon: "📢",
      color: "bg-white-100 text-black-700",
    },
  ];

  const handleSettingsCardClick = (cardId) => {
    // You'll need to implement navigation logic here
    // This might require passing the selectedProject from context or props
    console.log(`Navigate to ${cardId}`);
  };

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

        {/* Footer with Settings Cards - Only show for superadmin */}
        {isAuthenticated && (
          <footer className="bg-white border-t border-gray-200 p-1">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-4 gap-4">
                {settingsCards.map((card) => (
                  <div
                    key={card.id}
                    onClick={() => handleSettingsCardClick(card.id)}
                    className={`
                      relative p-4 rounded-sm border cursor-pointer 
                      transition-all duration-200 hover:shadow-lg hover:scale-105
                      ${card.color}
                    `}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">{card.icon}</div>
                      <div className="text-sm font-medium text-gray-700 leading-tight break-words whitespace-normal text-center">
                        {card.name}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
};

export default Layout;
