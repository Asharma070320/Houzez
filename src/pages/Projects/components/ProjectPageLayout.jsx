// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import ProjectNavBar from "./ProjectNavBar";
// import { PropertyDetailsPage } from "../ProjectDetails/PropertyDetailsPage";
// import { UsersPage } from "../ProjectDetails/UsersPage";
// import ConfigurationPage from "../ProjectDetails/ConfigurationPage";
// import { usePropertyContext } from "../../../contexts/PropertyContext";

// const ProjectPageLayout = () => {
//   const { projectId, tab } = useParams();
//   const navigate = useNavigate();

//   const { getProperty } = usePropertyContext();

//   const [companyId, setCompanyId] = useState(null);

//   const activeTab = tab || "property-details";

//   useEffect(() => {
//     const fetchCompanyId = async () => {
//       const res = await getProperty(projectId);
//       // console.log("res for company", res);
//       console.log("id", res.data?.companyId._id);
//       if (res.success) {
//         setCompanyId(res.data?.companyId?._id); // adjust key name if API returns differently
//       }
//     };

//     if (projectId) {
//       fetchCompanyId();
//     }
//   }, [projectId, getProperty]);
//   console.log("company id ", companyId);
//   const handleTabChange = (tabId) => {
//     // Navigate to the new tab
//     navigate(`/projects/${projectId}/${tabId}`);
//   };

//   const handleBack = () => {
//     // Navigate back to projects list
//     navigate("/projects");
//   };

//   // Function to render the active component based on the current tab
//   const renderActiveComponent = () => {
//     switch (activeTab) {
//       case "property-details":
//         return <PropertyDetailsPage projectId={projectId} />;
//       case "configuration":
//         return <ConfigurationPage projectId={projectId} />;

//       case "users":
//         return <UsersPage projectId={projectId} companyId={companyId} />;
//       // case "report-style":
//       //   return <ReportStylePage projectId={projectId} />;
//       // case "email-templates":
//       //   return <EmailTemplatesPage projectId={projectId} />;
//       // case "project-analytics":
//       //   return <ProjectAnalyticsPage projectId={projectId} />;
//       // default:
//       //   return <UsersPage projectId={projectId} />;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <ProjectNavBar
//         activeTab={activeTab}
//         onTabChange={handleTabChange}
//         projectId={projectId}
//         onBack={handleBack}
//       />

//       {/* Content Area */}
//       <div className="bg-white min-h-[calc(100vh-200px)]">
//         {renderActiveComponent()}
//       </div>
//     </div>
//   );
// };

// export default ProjectPageLayout;

//improved
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProjectNavBar from "./ProjectNavBar";
import { PropertyDetailsPage } from "../ProjectDetails/PropertyDetailsPage";
import { UsersPage } from "../ProjectDetails/UsersPage";
import ConfigurationPage from "../ProjectDetails/ConfigurationPage";
import { usePropertyContext } from "../../../contexts/PropertyContext";

const ProjectPageLayout = () => {
  const { projectId, tab } = useParams();
  const navigate = useNavigate();
  const { getProperty } = usePropertyContext();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const activeTab = tab || "property-details";

  // Fetch property data once and pass it down to child components
  useEffect(() => {
    const fetchPropertyData = async () => {
      if (!projectId) return;

      try {
        setLoading(true);
        setError(null);
        const result = await getProperty(projectId);

        if (result.success) {
          setProperty(result.data);
        } else {
          setError(result.error || "Failed to fetch property details");
        }
      } catch (err) {
        console.error("Error fetching property:", err);
        setError("Failed to fetch property details");
      } finally {
        setLoading(false);
      }
    };

    fetchPropertyData();
  }, [projectId, getProperty]);

  const handleTabChange = (tabId) => {
    navigate(`/projects/${projectId}/${tabId}`);
  };

  const handleBack = () => {
    navigate("/projects");
  };

  // Function to render the active component with property data
  const renderActiveComponent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
          <span className="ml-4 text-gray-600">Loading property data...</span>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="text-red-500 mb-2">Error loading property</div>
            <div className="text-gray-600">{error}</div>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
            >
              Retry
            </button>
          </div>
        </div>
      );
    }

    if (!property) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Property not found</div>
        </div>
      );
    }

    const commonProps = {
      projectId,
      property, // Pass the complete property object
    };

    switch (activeTab) {
      case "property-details":
        return <PropertyDetailsPage {...commonProps} />;
      case "configuration":
        return <ConfigurationPage {...commonProps} />;
      case "users":
        return <UsersPage {...commonProps} />;
      default:
        return <PropertyDetailsPage {...commonProps} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <ProjectNavBar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        property={property}
        onBack={handleBack}
      />

      {/* Content Area */}
      <div className="bg-white min-h-[calc(100vh-200px)]">
        {renderActiveComponent()}
      </div>
    </div>
  );
};

export default ProjectPageLayout;
