import { Package } from "lucide-react";

const PlaceholderSection = ({ title, description }) => (
  <div className="space-y-6">
    <div>
      <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
      <p className="text-gray-600">{description}</p>
    </div>
    <div className="bg-white p-8 rounded-xl shadow-sm border text-center">
      <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
        <Package className="w-8 h-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {title} Management
      </h3>
      <p className="text-gray-600 mb-4">
        This section will be implemented with full CRUD operations, search,
        filtering, and data management capabilities.
      </p>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left">
        <h4 className="font-medium text-blue-900 mb-2">API Endpoints Ready:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>
            • GET /api/{title.toLowerCase().replace(/\s+/g, "-")} - List all
            items
          </li>
          <li>
            • POST /api/{title.toLowerCase().replace(/\s+/g, "-")} - Create new
            item
          </li>
          <li>
            • PUT /api/{title.toLowerCase().replace(/\s+/g, "-")}/:id - Update
            item
          </li>
          <li>
            • DELETE /api/{title.toLowerCase().replace(/\s+/g, "-")}/:id -
            Delete item
          </li>
        </ul>
      </div>
    </div>
  </div>
);

export default PlaceholderSection;
