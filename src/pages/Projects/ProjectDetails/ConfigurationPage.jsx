import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import ConfigPageNavBar from "./ProjectDetailsComponents/ConfigPageNavBar";
import ConfigDetails from "./ProjectDetailsComponents/ConfigDetails";
import LayoutsPage from "./ProjectDetailsComponents/LayoutsPage";
import FloorLayoutComponentPage from "./ProjectDetailsComponents/FloorLayoutComponentPage";
import BuildingElementsPage from "./ProjectDetailsComponents/BuildingElementsPage";

const ConfigurationPage = ({
  projectId,
  property,
  activeConfigTab = "details",
}) => {
  const navigate = useNavigate();
  const [selectedComponentId, setSelectedComponentId] = useState(null);

  // Check for stored component ID when navigating to layouts
  useEffect(() => {
    if (activeConfigTab === "layout") {
      const storedComponentId = sessionStorage.getItem("selectedComponentId");
      if (storedComponentId) {
        setSelectedComponentId(storedComponentId);
        // Clear it after use
        sessionStorage.removeItem("selectedComponentId");
      }
    }
  }, [activeConfigTab]);

  const handleConfigTabChange = (tabId) => {
    // Clear component selection when navigating away from layouts
    if (tabId !== "layout") {
      setSelectedComponentId(null);
    }
    navigate(`/projects/${projectId}/configuration/${tabId}`);
  };

  const renderConfigContent = () => {
    const commonProps = {
      projectId,
      property,
      onTabChange: handleConfigTabChange,
    };

    switch (activeConfigTab) {
      case "details":
        return <ConfigDetails {...commonProps} />;
      case "layout":
        return (
          <LayoutsPage
            {...commonProps}
            selectedComponentId={selectedComponentId}
          />
        );
      case "floor-layout-component":
        return <FloorLayoutComponentPage {...commonProps} />;
      case "building-elements":
        return <BuildingElementsPage {...commonProps} />;
      default:
        return <ConfigDetails {...commonProps} />;
    }
  };

  return (
    <div className="">
      <ConfigPageNavBar
        activeTab={activeConfigTab}
        onTabChange={handleConfigTabChange}
        projectId={projectId}
      />

      {/* <div className="mb-6">
          <p className="text-gray-600">
            Project: {property?.name || projectId}
          </p>
        </div> */}
      {renderConfigContent()}
    </div>
  );
};

export default ConfigurationPage;
