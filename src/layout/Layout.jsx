import { useState } from "react";
import { Outlet, useLocation, useNavigate, useParams } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import Header from "./Header";
import Sidebar from "./Sidebar";

const Layout = () => {
  const { isAuthenticated, user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isFooterExpanded, setIsFooterExpanded] = useState(false);
  const location = useLocation();
  const { projectId } = useParams();
  const navigate = useNavigate();
  // Extract current section from pathname
  const currentSection = location.pathname.split("/")[1] || "dashboard";

  // Settings cards data with professional icons and styling
  const settingsCards = [
    {
      id: "emailsection",
      name: "Email Center",
      icon: "✉️",
      description: "Email Management",
      color: "bg-blue-50 hover:bg-blue-100 border-blue-200",
    },
    {
      id: "reportstyle",
      name: "Reports",
      icon: "📊",
      description: "Report Templates",
      color: "bg-green-50 hover:bg-green-100 border-green-200",
    },
    {
      id: "broadcast",
      name: "Broadcast",
      icon: "📢",
      description: "Communications",
      color: "bg-purple-50 hover:bg-purple-100 border-purple-200",
    },
  ];
  if (user?.role === "clientadmin") {
    settingsCards.push({
      id: "settings",
      name: "Settings",
      icon: "⚙️",
      description: "System Configuration",
      color: "bg-slate-50 hover:bg-slate-100 border-slate-200",
    });
  }
  const handleSettingsCardClick = (cardId) => {
    // You'll need to implement navigation logic here
    // This might require passing the selectedProject from context or props
    if (cardId === "emailsection") {
      navigate(`/emailCenter`);
    }
    if (cardId === "settings") {
      navigate(`/settings`);
    }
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

        {/* Hover Expandable Footer */}
        {isAuthenticated &&
          (user.role === "clientadmin" ? (
            <footer
              className="bg-white border-t border-gray-200 relative overflow-hidden transition-all duration-500 ease-in-out"
              onMouseEnter={() => setIsFooterExpanded(true)}
              onMouseLeave={() => setIsFooterExpanded(false)}
            >
              <div className="max-w-7xl mx-auto">
                {/* Settings Cards - Animated from bottom */}
                <div
                  className={`
                  transform transition-all duration-500 ease-in-out
                  ${
                    isFooterExpanded
                      ? "translate-y-0 opacity-100 max-h-48"
                      : "translate-y-full opacity-0 max-h-0"
                  }
                `}
                >
                  <div className="px-4 pt-6 pb-4">
                    {/* Quick Access Header */}

                    {/* Settings Cards Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {settingsCards.map((card, index) => (
                        <div
                          key={card.id}
                          onClick={() => handleSettingsCardClick(card.id)}
                          className={`
                          group relative p-4 rounded-lg border-2 cursor-pointer 
                          transition-all duration-300 ease-in-out
                          hover:shadow-md hover:-translate-y-1 hover:border-opacity-80
                          ${card.color}
                          transform
                          ${
                            isFooterExpanded
                              ? `translate-y-0 opacity-100`
                              : "translate-y-8 opacity-0"
                          }
                        `}
                          style={{
                            transitionDelay: isFooterExpanded
                              ? `${index * 100}ms`
                              : "0ms",
                          }}
                        >
                          <div className="flex flex-col items-center text-center space-y-2">
                            <div className="text-2xl transition-transform duration-300 group-hover:scale-110">
                              {card.icon}
                            </div>
                            <div className="space-y-1">
                              <div className="text-sm font-semibold text-gray-800 leading-tight">
                                {card.name}
                              </div>
                              <div className="text-xs text-gray-600 opacity-75">
                                {card.description}
                              </div>
                            </div>
                          </div>

                          {/* Subtle hover indicator */}
                          <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Bottom - Always visible trigger area */}
                <div
                  className={`
                  px-4 py-3 border-t border-gray-100 cursor-pointer
                  transition-all duration-300 ease-in-out
                  ${
                    isFooterExpanded
                      ? "bg-gray-50"
                      : "bg-white hover:bg-gray-50"
                  }
                `}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 space-y-2 sm:space-y-0">
                    <div className="flex items-center space-x-4">
                      <span>© 2025 Houzez</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="hidden sm:inline">Admin Panel v1.1</span>
                      {/* Hover indicator */}
                      <div
                        className={`
                      transition-all duration-300 ease-in-out
                      ${
                        isFooterExpanded
                          ? "opacity-100 rotate-180"
                          : "opacity-60 hover:opacity-100"
                      }
                    `}
                      >
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span>Logged in as:</span>
                      <span className="font-medium text-gray-700">
                        {user?.name || user?.email}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </footer>
          ) : (
            <footer
              className="bg-white border-t border-gray-200 relative overflow-hidden transition-all duration-500 ease-in-out"
              onMouseEnter={() => setIsFooterExpanded(true)}
              onMouseLeave={() => setIsFooterExpanded(false)}
            >
              <div className="max-w-7xl mx-auto">
                {/* Settings Cards - Animated from bottom */}
                <div
                  className={`
                  transform transition-all duration-500 ease-in-out
                  ${
                    isFooterExpanded
                      ? "translate-y-0 opacity-100 max-h-48"
                      : "translate-y-full opacity-0 max-h-0"
                  }
                `}
                >
                  <div className="px-4 pt-6 pb-4">
                    {/* Quick Access Header */}

                    {/* Settings Cards Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {settingsCards.map((card, index) => (
                        <div
                          key={card.id}
                          onClick={() => handleSettingsCardClick(card.id)}
                          className={`
                          group relative p-4 rounded-lg border-2 cursor-pointer 
                          transition-all duration-300 ease-in-out
                          hover:shadow-md hover:-translate-y-1 hover:border-opacity-80
                          ${card.color}
                          transform
                          ${
                            isFooterExpanded
                              ? `translate-y-0 opacity-100`
                              : "translate-y-8 opacity-0"
                          }
                        `}
                          style={{
                            transitionDelay: isFooterExpanded
                              ? `${index * 100}ms`
                              : "0ms",
                          }}
                        >
                          <div className="flex flex-col items-center text-center space-y-2">
                            <div className="text-2xl transition-transform duration-300 group-hover:scale-110">
                              {card.icon}
                            </div>
                            <div className="space-y-1">
                              <div className="text-sm font-semibold text-gray-800 leading-tight">
                                {card.name}
                              </div>
                              <div className="text-xs text-gray-600 opacity-75">
                                {card.description}
                              </div>
                            </div>
                          </div>

                          {/* Subtle hover indicator */}
                          <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Bottom - Always visible trigger area */}
                <div
                  className={`
                  px-4 py-3 border-t border-gray-100 cursor-pointer
                  transition-all duration-300 ease-in-out
                  ${
                    isFooterExpanded
                      ? "bg-gray-50"
                      : "bg-white hover:bg-gray-50"
                  }
                `}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 space-y-2 sm:space-y-0">
                    <div className="flex items-center space-x-4">
                      <span>© 2025 Houzez</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="hidden sm:inline">Admin Panel v1.1</span>
                      {/* Hover indicator */}
                      <div
                        className={`
                      transition-all duration-300 ease-in-out
                      ${
                        isFooterExpanded
                          ? "opacity-100 rotate-180"
                          : "opacity-60 hover:opacity-100"
                      }
                    `}
                      >
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span>Logged in as:</span>
                      <span className="font-medium text-gray-700">
                        {user?.name || user?.email}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </footer>
          ))}
      </div>
    </div>
  );
};

export default Layout;
