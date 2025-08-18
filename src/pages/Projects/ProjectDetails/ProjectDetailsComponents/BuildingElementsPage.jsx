import React, { useState } from "react";
import {
  Home,
  Zap,
  Droplets,
  Wind,
  Plus,
  Edit,
  Trash2,
  Settings,
} from "lucide-react";

const BuildingElementsPage = ({ projectId, property }) => {
  const [elements] = useState([
    {
      id: 1,
      name: "Main Electrical Panel",
      category: "Electrical",
      type: "Panel",
      location: "Ground Floor - Utility Room",
      specifications: "400A, 3-Phase",
      status: "Active",
      installDate: "2024-01-10",
      maintenanceDue: "2024-07-10",
    },
    {
      id: 2,
      name: "HVAC Unit - Zone 1",
      category: "HVAC",
      type: "Air Handler",
      location: "Roof Level",
      specifications: "50 Ton Capacity",
      status: "Active",
      installDate: "2024-01-15",
      maintenanceDue: "2024-04-15",
    },
    {
      id: 3,
      name: "Water Main Valve",
      category: "Plumbing",
      type: "Valve",
      location: "Basement - Mechanical Room",
      specifications: "6 inch Gate Valve",
      status: "Active",
      installDate: "2023-12-20",
      maintenanceDue: "2024-12-20",
    },
    {
      id: 4,
      name: "Fire Suppression System",
      category: "Safety",
      type: "Sprinkler System",
      location: "Building Wide",
      specifications: "Wet Pipe System",
      status: "Active",
      installDate: "2024-01-05",
      maintenanceDue: "2024-04-05",
    },
    {
      id: 5,
      name: "Emergency Generator",
      category: "Electrical",
      type: "Generator",
      location: "Exterior - East Side",
      specifications: "100kW Diesel",
      status: "Standby",
      installDate: "2024-01-12",
      maintenanceDue: "2024-03-12",
    },
  ]);

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Electrical":
        return <Zap className="w-5 h-5" />;
      case "Plumbing":
        return <Droplets className="w-5 h-5" />;
      case "HVAC":
        return <Wind className="w-5 h-5" />;
      default:
        return <Home className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Standby":
        return "bg-yellow-100 text-yellow-800";
      case "Maintenance":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const categories = [...new Set(elements.map((e) => e.category))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Building Elements
          </h3>
          <p className="text-sm text-gray-600">
            Manage building systems and infrastructure components
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors">
          <Plus className="w-4 h-4" />
          Add Element
        </button>
      </div>

      {/* Category Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((category) => {
          const categoryElements = elements.filter(
            (e) => e.category === category
          );
          const activeCount = categoryElements.filter(
            (e) => e.status === "Active"
          ).length;

          return (
            <div
              key={category}
              className="bg-white rounded-lg border border-gray-200 p-4"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-red-50 rounded-lg text-red-500">
                  {getCategoryIcon(category)}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{category}</h4>
                  <p className="text-sm text-gray-600">
                    {categoryElements.length} elements
                  </p>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                {activeCount} active, {categoryElements.length - activeCount}{" "}
                others
              </div>
            </div>
          );
        })}
      </div>

      {/* Elements Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h4 className="font-medium text-gray-900">
            Building Elements Directory
          </h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Element
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Maintenance Due
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {elements.map((element) => (
                <tr key={element.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">
                        {element.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {element.type} - {element.specifications}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="text-red-500">
                        {getCategoryIcon(element.category)}
                      </div>
                      <span className="text-sm text-gray-900">
                        {element.category}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {element.location}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        element.status
                      )}`}
                    >
                      {element.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {element.maintenanceDue}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                        <Settings className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-600 hover:bg-gray-50 rounded">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Maintenance Schedule */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h4 className="font-medium text-gray-900 mb-4">Upcoming Maintenance</h4>
        <div className="space-y-3">
          {elements
            .filter(
              (e) =>
                new Date(e.maintenanceDue) <=
                new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
            )
            .sort(
              (a, b) => new Date(a.maintenanceDue) - new Date(b.maintenanceDue)
            )
            .map((element) => (
              <div
                key={element.id}
                className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="text-yellow-600">
                    {getCategoryIcon(element.category)}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      {element.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {element.location}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">
                    {element.maintenanceDue}
                  </div>
                  <div className="text-xs text-gray-500">Maintenance Due</div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default BuildingElementsPage;
