import { useState } from "react";
import { useParams } from "react-router";

const EmailCenter = () => {
  const [activeTab, setActiveTab] = useState("all");
  return (
    <div className="p-6">
      {/* Page Title */}
      <h1 className="text-2xl font-bold text-red-600 mb-4">Email Center</h1>
      <hr className="border-gray-300 mb-6" />

      {/* Card Container */}
      <div className="bg-white rounded-lg shadow p-6">
        {/* Header */}

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-5 py-2 rounded font-medium ${
              activeTab === "all"
                ? "bg-red-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All Users
          </button>
          <button
            onClick={() => setActiveTab("specific")}
            className={`px-5 py-2 rounded font-medium ${
              activeTab === "specific"
                ? "bg-red-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Specific Users
          </button>
        </div>

        {/* Form */}
        <form className="space-y-4">
          {activeTab === "specific" && (
            <div>
              <label className="block text-sm font-medium mb-1">
                Search User<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Search by email"
                className="w-full border rounded px-3 py-2"
              />
              <p className="mt-1 text-sm text-gray-500">Selected Users: None</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">
              Subject<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter email subject"
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Message<span className="text-red-500">*</span>
            </label>
            <textarea
              rows="4"
              placeholder="Enter email message"
              className="w-full border rounded px-3 py-2"
            ></textarea>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
            >
              Send
            </button>
            <button
              type="reset"
              className="bg-white text-black border-1 border-red-600 hover:text-white px-6 py-2 rounded hover:bg-red-600"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmailCenter;
