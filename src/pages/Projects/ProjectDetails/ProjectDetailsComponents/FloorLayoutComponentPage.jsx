import React, { useState } from "react";
import {
  Square,
  Circle,
  Triangle,
  Hexagon,
  Plus,
  Edit,
  Trash2,
  Copy,
} from "lucide-react";

const FloorLayoutComponentPage = ({ projectId, property }) => {
  const [components] = useState([
    {
      id: 1,
      name: "Room Rectangle",
      type: "Rectangle",
      category: "Rooms",
      width: 100,
      height: 80,
      color: "#3B82F6",
      isDefault: true,
      usageCount: 15,
    },
    {
      id: 2,
      name: "Circular Area",
      type: "Circle",
      category: "Areas",
      radius: 50,
      color: "#10B981",
      isDefault: false,
      usageCount: 8,
    },
    {
      id: 3,
      name: "Staircase",
      type: "Custom",
      category: "Structural",
      width: 60,
      height: 120,
      color: "#F59E0B",
      isDefault: true,
      usageCount: 3,
    },
    {
      id: 4,
      name: "Door Opening",
      type: "Rectangle",
      category: "Openings",
      width: 20,
      height: 5,
      color: "#8B5CF6",
      isDefault: true,
      usageCount: 25,
    },
  ]);

  const getComponentIcon = (type) => {
    switch (type) {
      case "Rectangle":
        return <Square className="w-4 h-4" />;
      case "Circle":
        return <Circle className="w-4 h-4" />;
      case "Triangle":
        return <Triangle className="w-4 h-4" />;
      default:
        return <Hexagon className="w-4 h-4" />;
    }
  };

  const categories = [...new Set(components.map((c) => c.category))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Floor Layout Components
          </h3>
          <p className="text-sm text-gray-600">
            Manage reusable components for floor plan layouts
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors">
          <Plus className="w-4 h-4" />
          Create Component
        </button>
      </div>

      {/* Component Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h4 className="font-medium text-gray-900 mb-3">Categories</h4>
            <div className="space-y-2">
              {categories.map((category) => {
                const count = components.filter(
                  (c) => c.category === category
                ).length;
                return (
                  <div
                    key={category}
                    className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50 cursor-pointer"
                  >
                    <span className="text-sm text-gray-700">{category}</span>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 mt-4">
            <h4 className="font-medium text-gray-900 mb-3">Statistics</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Components:</span>
                <span className="font-medium">{components.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Default Components:</span>
                <span className="font-medium">
                  {components.filter((c) => c.isDefault).length}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Most Used:</span>
                <span className="font-medium">
                  {Math.max(...components.map((c) => c.usageCount))}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Components Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {components.map((component) => (
              <div
                key={component.id}
                className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
              >
                {/* Component Preview */}
                <div className="bg-gray-50 rounded-md h-24 mb-3 flex items-center justify-center relative">
                  <div
                    className="flex items-center justify-center"
                    style={{ color: component.color }}
                  >
                    {getComponentIcon(component.type)}
                  </div>
                  {component.isDefault && (
                    <span className="absolute top-2 right-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      Default
                    </span>
                  )}
                </div>

                {/* Component Info */}
                <div className="space-y-2">
                  <h5 className="font-medium text-gray-900">
                    {component.name}
                  </h5>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="bg-gray-100 px-2 py-1 rounded">
                      {component.type}
                    </span>
                    <span className="bg-gray-100 px-2 py-1 rounded">
                      {component.category}
                    </span>
                  </div>

                  <div className="text-xs text-gray-600">
                    {component.type === "Circle" ? (
                      <span>Radius: {component.radius}px</span>
                    ) : (
                      <span>
                        Size: {component.width}×{component.height}px
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      Used {component.usageCount} times
                    </span>
                    <div
                      className="w-4 h-4 rounded border border-gray-300"
                      style={{ backgroundColor: component.color }}
                      title="Component Color"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-1 mt-4 pt-3 border-t border-gray-100">
                  <button className="flex items-center gap-1 px-2 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded">
                    <Edit className="w-3 h-3" />
                    Edit
                  </button>
                  <button className="flex items-center gap-1 px-2 py-1 text-xs text-green-600 hover:bg-green-50 rounded">
                    <Copy className="w-3 h-3" />
                    Clone
                  </button>
                  <button className="flex items-center gap-1 px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded ml-auto">
                    <Trash2 className="w-3 h-3" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Component Library Actions */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
            <h4 className="font-medium text-gray-900 mb-4">
              Component Library Actions
            </h4>
            <div className="flex flex-wrap gap-3">
              <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">
                Import Components
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                Export Library
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                Reset to Default
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloorLayoutComponentPage;
