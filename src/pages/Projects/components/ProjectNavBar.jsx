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

const ProjectNavBar = ({ activeTab, onTabChange, projectId, onBack }) => {
  const navigationTabs = [
    {
      id: "property-details",
      label: "Property Details",
      icon: Building2,
    },
    {
      id: "configuration",
      label: "Configuration",
      icon: Settings,
    },
    {
      id: "users",
      label: "Users",
      icon: Users,
    },
    // {
    //   id: "report-style",
    //   label: "Report Style",
    //   icon: FileText,
    // },
    // {
    //   id: "email-templates",
    //   label: "Email Templates",
    //   icon: Mail,
    // },
    // {
    //   id: "project-analytics",
    //   label: "Project Analytics",
    //   icon: BarChart3,
    // },
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-6 py-4">
        {/* Project Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Project Management
              </h1>
              <p className="text-sm text-gray-600">
                Managing project: {projectId}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        {/* <div className="flex gap-2 overflow-x-auto">
          {navigationTabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-gray-200 text-gray-900"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                <IconComponent className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div> */}
        {/* <div className="flex gap-3 overflow-x-auto">
          {navigationTabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap border-2 ${
                  isActive
                    ? "bg-orange-100 border-orange-300 text-orange-900 shadow-sm"
                    : "bg-white border-orange-300 text-orange-700 hover:bg-orange-50 hover:shadow-sm"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div> */}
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

export default ProjectNavBar;

//improved
// import React from "react";
// import {
//   ArrowLeft,
//   Building2,
//   Settings,
//   Users,
//   FileText,
//   Mail,
//   BarChart3,
// } from "lucide-react";

// const ProjectNavBar = ({ activeTab, onTabChange, property, onBack }) => {
//   const navigationTabs = [
//     {
//       id: "property-details",
//       label: "Property Details",
//       icon: Building2,
//     },
//     {
//       id: "configuration",
//       label: "Configuration",
//       icon: Settings,
//     },
//     {
//       id: "users",
//       label: "Users",
//       icon: Users,
//     },
//     {
//       id: "report-style",
//       label: "Report Style",
//       icon: FileText,
//     },
//     {
//       id: "email-templates",
//       label: "Email Templates",
//       icon: Mail,
//     },
//     {
//       id: "project-analytics",
//       label: "Project Analytics",
//       icon: BarChart3,
//     },
//   ];

//   return (
//     <div className="bg-white border-b border-gray-200 shadow-sm">
//       <div className="px-6 py-4">
//         {/* Project Header */}
//         <div className="flex items-center justify-between mb-6">
//           <div className="flex items-center gap-4">
//             <button
//               onClick={onBack}
//               className="p-2 hover:bg-gray-100 rounded-md transition-colors"
//             >
//               <ArrowLeft className="w-5 h-5 text-gray-600" />
//             </button>
//             <div>
//               <h1 className="text-2xl font-bold text-gray-900">
//                 {property?.name || "Project Management"}
//               </h1>
//               <div className="flex items-center gap-4 mt-1">
//                 <p className="text-sm text-gray-600">
//                   {property?.companyId?.companyName ||
//                     property?.companyId?.name ||
//                     "Unknown Company"}
//                 </p>
//                 {property && (
//                   <span
//                     className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                       property.isActive
//                         ? "bg-green-100 text-green-800"
//                         : "bg-red-100 text-red-800"
//                     }`}
//                   >
//                     {property.isActive ? "Active" : "Inactive"}
//                   </span>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Additional project info */}
//           {property && (
//             <div className="hidden md:block text-right text-sm text-gray-600">
//               <div>
//                 Location: {property.location?.city || property.city || "N/A"}
//               </div>
//               <div>
//                 Users: {property.numberOfUsers || property.userCount || 0}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Navigation Tabs - Red Theme */}
//         <div className="flex gap-4 overflow-x-auto justify-center">
//           {navigationTabs.map((tab) => {
//             const IconComponent = tab.icon;
//             const isActive = activeTab === tab.id;

//             return (
//               <button
//                 key={tab.id}
//                 onClick={() => onTabChange(tab.id)}
//                 className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap border-2 ${
//                   isActive
//                     ? "bg-red-500 border-red-500 text-white shadow-lg transform scale-105"
//                     : "bg-white border-red-200 text-red-700 hover:bg-red-50 hover:border-red-300 hover:shadow-md"
//                 }`}
//               >
//                 <IconComponent className="w-4 h-4" />
//                 {tab.label}
//               </button>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProjectNavBar;
