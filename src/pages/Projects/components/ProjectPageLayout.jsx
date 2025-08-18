//improved
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProjectNavBar from "./ProjectNavBar";
import { PropertyDetailsPage } from "../ProjectDetails/PropertyDetailsPage";
import { UsersPage } from "../ProjectDetails/UsersPage";
import ConfigurationPage from "../ProjectDetails/ConfigurationPage";
import { usePropertyContext } from "../../../contexts/PropertyContext";

const ProjectPageLayout = () => {
  const { projectId, tab, configTab } = useParams();
  const navigate = useNavigate();
  const { getProperty } = usePropertyContext();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const activeTab = tab || "property-details";
  const activeConfigTab = configTab || "details";

  // FIX: if tab is "configuration" OR configTab exists, treat as configuration
  const navActiveTab =
    tab === "configuration" || configTab ? "configuration" : activeTab;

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
    if (tabId === "configuration") {
      navigate(`/projects/${projectId}/${tabId}`);
    } else {
      navigate(`/projects/${projectId}/${tabId}`);
    }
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

    const isConfigurationRoute = tab === "configuration" || configTab;

    switch (isConfigurationRoute ? "configuration" : activeTab) {
      case "property-details":
        return <PropertyDetailsPage {...commonProps} />;
      case "configuration":
        return (
          <ConfigurationPage
            {...commonProps}
            activeConfigTab={activeConfigTab}
          />
        );
      case "users":
        return <UsersPage {...commonProps} />;
      default:
        return <PropertyDetailsPage {...commonProps} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <ProjectNavBar
        activeTab={navActiveTab}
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
