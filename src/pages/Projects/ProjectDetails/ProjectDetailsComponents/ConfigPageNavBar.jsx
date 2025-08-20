import React from "react";
import {
  ArrowLeft,
  Building2,
  Settings,
  Users,
  FileText,
  Mail,
  BarChart3,
} from "lucide-react";

const ConfigPageNavBar = ({ activeTab, onTabChange, projectId, onBack }) => {
  const navigationTabs = [
    {
      id: "details",
      label: "Details",
      icon: Building2,
    },
    {
      id: "layout",
      label: "Layouts",
      icon: Settings,
    },
    // {
    //   id: "floor-layout-component",
    //   label: "Floor Layout Component",
    //   icon: Users,
    // },
    // {
    //   id: "building-elements",
    //   label: "Building Elements",
    //   icon: FileText,
    // },
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex gap-10 overflow-x-auto justify-center">
          {navigationTabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap border ${
                  isActive
                    ? "bg-red-500 border-red-500 text-white shadow-sm"
                    : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ConfigPageNavBar;
