import React, { useRef } from "react";
import { useLocation, useParams } from "react-router";
import { useProjectDashboardContext } from "../../contexts/ProjectDashboardContext";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import BarChart, {
  CategoryBarChart,
  // InspectorMirStatusPieChart,
  InspectorStatusBarChart,
  InspectorStatusPieChart,
  MirPassRatePieChart,
  SubCategoryBarChart,
} from "./BarChart";

const ProjectDashboard = () => {
  const { projectId } = useParams();

  const {
    socmData,
    setSocmData,
    ncrData,
    setNcrData,
    loading,
    concreteData,
    reportData,
    setReportData,
    materialData,
    setMaterialData,
    materialDataArray,
    setmaterialDataArray,
    learningData,
    setlearningDataArray,
    sopData,
    setSopData,
    msData,
    setMsData,
    reportDate,
    setReportDate,
    mirData,
    setMirData,
  } = useProjectDashboardContext(projectId);
  console.log({ ncrData });
  console.log({ socmData });
  console.log(loading, "loading");
  console.log("reportDashboard", { reportData });
  console.log({ learningData }, "Asssss");
  console.log({ mirData });
  console.log({ reportDate });

  const location = useLocation();
  const { property } = location.state || [];
  console.log({ property });
  const contentRef = useRef(null);
  const salesData = {
    labels: ["Q1", "Q2", "Q3", "Q4"],
    datasets: [
      {
        label: "Revenue ($)",
        data: [125000, 150000, 175000, 200000],
        backgroundColor: "rgba(75, 192, 192, 0.8)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  };
  const handleDate = (e) => {
    setReportDate(e.target.value);
    console.log("date", e.target.value);
  };
  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen p-2 sm:p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-2 md:p-4 lg:p-6">
      {/* Header */}
      {/* <div className="bg-white rounded-lg shadow-md p-4 md:p-6 mb-4 md:mb-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-red-600 relative mr-4 flex items-center justify-center rounded-lg shadow-lg">
              <div className="text-white text-xs font-bold text-center">
                <div className="bg-blue-600 w-full h-1.5 mb-1 rounded"></div>
                <div className="text-xs">Aura Big Limited</div>
              </div>
            </div>
          </div>
          <h1 className="text-xl md:text-2xl xl:text-3xl font-bold text-blue-600 text-center">Daily Quality Report</h1>
          <div className="text-center md:text-right">
            <div className="text-lg font-semibold text-gray-700">Houzer</div>
          </div>
        </div>
      </div> */}

      {/* Project Information */}
      {/* <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 border-l-4 border-blue-500 shadow-sm rounded-r-lg">
          <div className="font-semibold text-sm text-gray-600">Project Name:</div>
          <div className="text-sm font-medium text-gray-800 mt-1">The estate residences</div>
        </div>
        <div className="bg-white p-4 border-l-4 border-green-500 shadow-sm rounded-r-lg">
          <div className="font-semibold text-sm text-gray-600">Location:</div>
          <div className="text-sm font-medium text-gray-800 mt-1">Sector-63A, Gurugram</div>
        </div>
        <div className="bg-white p-4 border-l-4 border-yellow-500 shadow-sm rounded-r-lg">
          <div className="font-semibold text-sm text-gray-600">Report Date:</div>
          <div className="text-sm font-medium text-blue-600 mt-1">26-Jul-25</div>
        </div>
        <div className="bg-white p-4 border-l-4 border-purple-500 shadow-sm rounded-r-lg">
          <div className="font-semibold text-sm text-gray-600">Report Prepared By:</div>
          <div className="text-sm font-medium text-gray-800 mt-1">Ajay</div>
        </div>
      </div> */}

      <div className="overflow-x-auto mb-6">
        <table className="min-w-full border border-gray-300 divide-y divide-gray-200">
          <tbody className="bg-white text-sm text-gray-800">
            <tr>
              <td className="px-4 py-3 font-semibold text-gray-600 border-r border-gray-200 w-1/4">
                Project Name:
              </td>
              <td className="px-4 py-3 w-1/4">{property.name}</td>
              <td className="px-4 py-3 font-semibold text-gray-600 border-r border-gray-200 w-1/4">
                Report Date:
              </td>
              <td className="px-4 py-3 text-blue-600 w-1/4">
                {/* <input type="date" onChange={handleDate} /> */}
                <input
                  type="date"
                  placeholder="Enter Date"
                  className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={reportDate}
                  onChange={handleDate}
                />
              </td>
            </tr>
            <tr className="bg-gray-50">
              <td className="px-4 py-3 font-semibold text-gray-600 border-r border-gray-200">
                Location:
              </td>
              <td className="px-4 py-3">{property.address}</td>
              <td className="px-4 py-3 font-semibold text-gray-600 border-r border-gray-200">
                Report Prepared By:
              </td>
              <td className="px-4 py-3">Ajay</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Main Dashboard Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {/* SOCM Dashboard */}
        <div className="bg-slate-800 rounded-xl p-4 text-white shadow-lg min-h-fit">
          <h3 className="text-center text-base font-bold mb-4 text-blue-300">
            SOCM Dashboard
          </h3>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-green-600 p-3 rounded-lg text-center shadow-md">
              <div className="text-xs mb-1 leading-tight">
                Cumulative recorded till previous day
              </div>
              <div className="text-2xl font-bold">{socmData.totalTillPrev}</div>
            </div>
            <div className="bg-gray-600 p-3 rounded-lg text-center shadow-md">
              <div className="text-xs mb-1 leading-tight">
                Closed till previous day
              </div>
              <div className="text-2xl font-bold">
                {socmData.completedTillPrev}
              </div>
            </div>
            <div className="bg-yellow-600 p-3 rounded-lg text-center shadow-md">
              <div className="text-xs mb-1 leading-tight">
                Issued on report date
              </div>
              <div className="text-2xl font-bold">{socmData.countOnDate}</div>
            </div>
            <div className="bg-red-800 p-3 rounded-lg text-center shadow-md">
              <div className="text-xs mb-1 leading-tight">
                Open on report date
              </div>
              <div className="text-2xl font-bold">
                {socmData.pendingSubmittedReassigned}
              </div>
            </div>
          </div>

          <div className="mb-4">
            <h4 className="text-center font-semibold mb-3 text-blue-300 text-sm">
              SOCM AGEING ANALYSIS
            </h4>
            <div className="grid grid-cols-3 gap-1 mb-3">
              <div className="bg-green-600 p-2 text-center rounded">
                <div className="text-xs mb-1">Less than 7 days</div>
                <div className="font-bold">{socmData.lessThan7Days}</div>
              </div>
              <div className="bg-yellow-600 p-2 text-center rounded">
                <div className="text-xs mb-1">
                  Greater than 7 days less Than 30 Days
                </div>
                <div className="font-bold">{socmData.between7And30}</div>
              </div>
              <div className="bg-red-800 p-2 text-center rounded">
                <div className="text-xs mb-1">30+ days</div>
                <div className="font-bold">{socmData.lessThan30Days}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="bg-gray-600 p-2 text-center rounded">
                <div className="text-xs mb-1">SOCM % converted to NCR</div>
                <div className="font-bold">{socmData.percentageConverted}</div>
              </div>
              <div className="bg-red-800 p-2 text-center rounded">
                <div className="text-xs mb-1">Converted to NCR</div>
                <div className="font-bold">{socmData.convertedToNcr}</div>
              </div>
            </div>
          </div>

          {/* <div className="flex justify-center">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-sm font-bold">
                {socmData.percentageConverted}
              </span>
            </div>
          </div> */}
        </div>

        {/* NCRs Dashboard */}
        <div className="bg-slate-800 rounded-xl p-4 text-white shadow-lg min-h-fit">
          <h3 className="text-center text-base font-bold mb-4 text-blue-300">
            NCRs Dashboard
          </h3>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="text-center">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-1 shadow-md">
                <span className="text-xs">✓</span>
              </div>
              <div className="text-xs mb-1 leading-tight">
                Cumulative till previous day
              </div>
              <div className="font-bold text-green-400">
                {ncrData.totalTillPrev}
              </div>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-1 shadow-md">
                <span className="text-xs">✓</span>
              </div>
              <div className="text-xs mb-1 leading-tight">
                Closed till previous day
              </div>
              <div className="font-bold text-green-400">
                {ncrData.completedTillPrev}
              </div>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-1 shadow-md">
                <span className="text-xs">!</span>
              </div>
              <div className="text-xs mb-1 leading-tight">
                Issued on report date
              </div>
              <div className="font-bold text-yellow-400">
                {ncrData.countOnDate}
              </div>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-red-800 rounded-full flex items-center justify-center mx-auto mb-1 shadow-md">
                <span className="text-xs">✕</span>
              </div>
              <div className="text-xs mb-1 leading-tight">
                Open on report date
              </div>
              <div className="font-bold text-red-400">
                {ncrData.pendingSubmittedReassigned}
              </div>
            </div>
          </div>

          <div className="mb-4">
            <h4 className="text-center font-semibold mb-3 text-blue-300 text-sm">
              NCR AGEING ANALYSIS
            </h4>
            <div className="grid grid-cols-3 gap-1 mb-3">
              <div className="bg-green-600 p-2 text-center rounded">
                <div className="text-xs mb-1">Less than 7 days</div>
                <div className="font-bold">{ncrData.lessThan30Days}</div>
              </div>
              <div className="bg-yellow-600 p-2 text-center rounded">
                <div className="text-xs mb-1">
                  Greater than 7 days less than 30 days
                </div>
                <div className="font-bold">{ncrData.between7And30}</div>
              </div>
              <div className="bg-red-800 p-2 text-center rounded">
                <div className="text-xs mb-1">Greater than 30 days</div>
                <div className="font-bold">{ncrData.lessThan30Days}</div>
              </div>
            </div>
            <div className="bg-red-800 p-2 text-center rounded">
              <div className="text-xs font-semibold">Open NCRs %</div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-sm font-bold">
                {ncrData.percentageConverted}
              </span>
            </div>
          </div>
        </div>

        {/* Training & Mockup Activities */}
        <div className="bg-slate-800 rounded-xl p-4 text-white shadow-lg min-h-fit">
          <h3 className="text-center text-base font-bold mb-4 text-blue-300">
            Training & Mockup Activities
          </h3>

          <div className="space-y-4 mb-4">
            <div>
              <div className="bg-yellow-500 p-2 rounded-lg mb-3 text-center shadow-md">
                <div className="font-semibold text-black text-sm">
                  TRAINING RECORD
                </div>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    <span>Cumulative Hours</span>
                  </div>
                  <span className="font-bold">120</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    <span>Staff Covered</span>
                  </div>
                  <span className="font-bold">25</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-gray-500 rounded-full mr-2"></span>
                    <span>Hours/Person</span>
                  </div>
                  <span className="font-bold">4.8</span>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-yellow-500 p-2 rounded-lg mb-3 text-center shadow-md">
                <div className="font-semibold text-black text-sm">MOCK UP</div>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                    <span>Total Mockups</span>
                  </div>
                  <span className="font-bold text-lg">1</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    <span>Today's Mockups</span>
                  </div>
                  <span className="font-bold text-lg">1</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-yellow-500 p-3 rounded-lg text-black shadow-md">
            <h4 className="font-semibold text-center mb-2 text-sm">
              TRAINING TOPICS
            </h4>
            <div className="text-xs space-y-1">
              <div>• Quality control procedures</div>
              <div>• Safety protocols</div>
              <div>• Material handling</div>
              <div>• Documentation guidelines</div>
            </div>
          </div>
        </div>

        {/* Project Overall Quality Score */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden min-h-fit">
          <div className="bg-gray-800 text-white p-3">
            <h3 className="text-center font-bold text-sm">
              Project Overall Quality Score
            </h3>
          </div>
          <div className="p-4">
            <div className="flex justify-center mb-4">
              <div className="relative w-24 h-24">
                <svg
                  className="w-full h-full transform -rotate-90"
                  viewBox="0 0 42 42"
                >
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#ef4444"
                    strokeWidth="3"
                    strokeDasharray="25 75"
                    strokeDashoffset="25"
                  ></circle>
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#eab308"
                    strokeWidth="3"
                    strokeDasharray="25 75"
                    strokeDashoffset="0"
                  ></circle>
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#22c55e"
                    strokeWidth="3"
                    strokeDasharray="50 75"
                    strokeDashoffset="-50"
                  ></circle>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-800">
                      61.00%
                    </div>
                    <div className="text-[8px] text-gray-600">
                      Quality Score
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Site Observations */}
          <div className="bg-yellow-400 p-3 mx-3 rounded-lg mb-3 shadow-md">
            <h4 className="font-bold text-center text-gray-800 mb-1 text-sm">
              SITE OBSERVATIONS
            </h4>
            <div className="text-center font-semibold text-gray-800 mb-1 text-xs">
              Good Practice Implemented
            </div>
            <ul className="text-xs text-gray-800">
              <li>• Proper Waste Disposal</li>
            </ul>
          </div>

          {/* Photo */}
          <div className="px-3 pb-3">
            <div className="bg-gray-200 rounded-lg h-20 flex items-center justify-center mb-2">
              <span className="text-gray-500 text-xs">Site Photo</span>
            </div>
            <p className="text-xs text-center text-gray-600">
              Exposed rebar observed in section 86
            </p>
          </div>
        </div>
      </div>

      {/* Work Inspection Record Section */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-8">
        {/* Concrete Casting Record */}
        <div className="xl:col-span-3 bg-slate-800 rounded-xl p-6 text-white shadow-lg">
          <div className="bg-yellow-500 p-3 rounded-lg mb-6 shadow-md">
            <h4 className="font-bold text-center text-black">
              CONCRETE CASTING RECORD
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8 mb-6">
            <div className="bg-yellow-400 text-black p-3 rounded-lg text-center text-sm shadow-md">
              CUMULATIVE QUANTITY TILL REPORT DATE
            </div>
            <div className="bg-yellow-400 text-black p-3 rounded-lg text-center text-sm shadow-md">
              CONCRETE STRENGTH RECORD
            </div>
          </div>

          <div className="space-y-4 text-sm mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="w-3 h-3 bg-blue-500 rounded-full mr-3"></span>
                <span>Cumulative Qty</span>
              </div>
              <span className="font-bold">{concreteData.allConcretes} </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="w-3 h-3 bg-gray-500 rounded-full mr-3"></span>
                <span>Current Month</span>
              </div>
              <span className="font-bold">
                {concreteData.currentMonthConcretes}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="w-3 h-3 bg-gray-500 rounded-full mr-3"></span>
                <span>Report Date</span>
              </div>
              <span className="font-bold">
                {concreteData.reportDateConcretes}
              </span>
            </div>
          </div>

          <div className="bg-yellow-500 p-3 rounded-lg mb-6 shadow-md">
            <h5 className="font-bold text-center text-black">
              PROJECT AVERAGE DAILY CONCRETING
            </h5>
          </div>

          <div className="text-center ">
            <div className="text-sm mb-2 text-blue-300">
              CURRENT MONTH AVERAGE
            </div>
            <div className="text-4xl font-bold text-white mb-1">
              {concreteData.avg}
            </div>
            {/* <div className="text-sm text-gray-400">m³/day</div> */}
          </div>
        </div>

        {/* Work Inspection Record Chart */}
        <div className="xl:col-span-6">
          <div className="bg-yellow-400 p-4 rounded-t-xl shadow-md">
            <h3 className="font-bold text-center text-gray-800 text-lg">
              Work Inspection Record (WIR)
            </h3>
          </div>
          <div className="bg-white p-6 rounded-b-xl shadow-lg">
            <div className="mb-8">
              <h4 className="font-bold mb-4 text-gray-800 text-lg">
                INSPECTION SUMMARY
              </h4>
              <div className="text-sm mb-6 text-gray-600">
                No. of inspections done per discipline
              </div>

              {/* Grid of 4 charts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {/* Category-wise Inspections */}
                <CategoryBarChart
                  reportData={reportData}
                  title="Inspections by Category"
                />

                {/* Sub-category-wise Inspections */}
                <SubCategoryBarChart
                  reportData={reportData}
                  title="Inspections by Sub-Category"
                />

                {/* Inspector Status Count */}
                <InspectorStatusBarChart
                  reportData={reportData}
                  title="Wir Status "
                />

                {/* Inspector Status Percentage Pie Chart */}
                <InspectorStatusPieChart
                  reportData={reportData}
                  title="Passed vs Failed %"
                />
              </div>
            </div>

            {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-gray-800 text-white p-3 text-center rounded-lg shadow-md">
        <div className="text-sm font-bold">1 DEC 20</div>
        <div className="text-xs">Start Date</div>
      </div>
      <div className="bg-gray-800 text-white p-3 text-center rounded-lg shadow-md">
        <div className="text-sm font-bold">26 DEC 20</div>
        <div className="text-xs">End Date</div>
      </div>
      <div className="bg-gray-800 text-white p-3 text-center rounded-lg shadow-md">
        <div className="text-sm font-bold">23 Days</div>
        <div className="text-xs">Duration</div>
      </div>
    </div> */}

            {/* Bar Chart */}
            {/* <div className="flex justify-between items-end gap-2 h-24">
      {[70, 60, 65, 55, 50, 45, 40, 35, 30, 45].map((height, index) => (
        <div
          key={index}
          className="bg-green-500 flex-1 rounded-t shadow-sm min-w-0"
          style={{ height: `${(height / 70) * 80}px` }}
        ></div>
      ))}
    </div> */}
          </div>
        </div>

        {/* WIR Status */}
        <div className="xl:col-span-3 space-y-6">
          {/* <div className="bg-white p-6 rounded-xl shadow-lg">
            <h4 className="font-bold mb-6 text-gray-800 text-lg">WIR STATUS</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">POLICY</span>
                <span className="bg-blue-500 text-white px-4 py-2 rounded-full font-bold shadow-md">
                  112
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">MINOR</span>
                <span className="font-bold text-gray-600 text-lg">0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">MAJOR</span>
                <span className="font-bold text-gray-600 text-lg">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">FINDING</span>
                <span className="font-bold text-gray-600 text-lg">2</span>
              </div>
            </div>
          </div> */}

          {/* Photo Gallery */}
          <div className="bg-blue-50 p-6 rounded-xl shadow-lg">
            <h4 className="font-bold text-center mb-4 text-gray-800">
              PHOTO GALLERY
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-gray-200 rounded-lg h-20 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
                >
                  <span className="text-gray-500 text-sm">Photo {i}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tables Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {/* Material Approval Record */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-yellow-400 p-4">
            <h4 className="font-bold text-center text-gray-800 text-lg">
              Material Approval Record (MAR)
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-4 font-semibold text-left">
                    Cumulative nos till previous day
                  </th>
                  <th className="border p-4 font-semibold text-left">
                    On the report date
                  </th>
                  <th className="border p-4 font-semibold text-left">
                    Detail of material tested on report date
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-4 text-center font-bold">
                    {console.log({ materialData })}
                    {materialData.materialCountOnReportDate}
                  </td>
                  <td className="border p-4 text-center font-bold">
                    {materialData.materialCountOnReportDate}
                  </td>
                  <td className="border p-4">
                    {" "}
                    {materialData.materials.map((item, index) => {
                      console.log({ item });
                      return <div key={item._id || index}>{item.name}</div>;
                    })}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Work Method Statement */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-yellow-400 p-4">
            <h4 className="font-bold text-center text-gray-800 text-lg">
              Work Method Statement (WMS)
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-4 font-semibold text-left">
                    Cumulative nos till previous day
                  </th>
                  <th className="border p-4 font-semibold text-left">
                    Nos of WMS on the report date
                  </th>
                  <th className="border p-4 font-semibold text-left">
                    Planned WMS
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-4 text-center font-bold">
                    {msData.previousDay.map((item, index) => {
                      return item.totalCount;
                    })}
                  </td>

                  <td className="border p-4 text-center font-bold">
                    {msData.reportDay.map((item, index) => {
                      return item.totalCount;
                    })}
                  </td>

                  <td className="border p-4">
                    {msData.reportDay.map((item, index) => {
                      if (!item.activityTitle) {
                        return null;
                      } else {
                        return item.activityTitle;
                      }
                    })
                      ? msData.previousDay.map((item, index) => {
                          if (!item.activityTitle) {
                            return null;
                          } else {
                            return item.activityTitle;
                          }
                        })
                      : ""}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* SOPs Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-yellow-400 p-4">
            <h4 className="font-bold text-center text-gray-800 text-lg">
              SOP'S, ITP's & MS
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-green-100">
                  <th className="border p-4 font-semibold text-left">
                    Cumulative docs published till previous day
                  </th>
                  <th className="border p-4 font-semibold text-left">
                    Published on report date
                  </th>
                  <th className="border p-4 font-semibold text-left">
                    Detail of document published on report date
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-4 text-center font-bold">
                    {sopData.previousDay.map((item, index) => {
                      return item.totalCount;
                    })}
                  </td>

                  <td className="border p-4 text-center font-bold">
                    {sopData.reportDay.map((item, index) => {
                      return item.totalCount;
                    })}
                  </td>

                  <td className="border p-4">
                    {sopData.reportDay.map((item, index) => {
                      if (!item.activityTitle) {
                        return null;
                      } else {
                        return item.activityTitle;
                      }
                    })
                      ? sopData.previousDay.map((item, index) => {
                          if (!item.activityTitle) {
                            return null;
                          } else {
                            return item.activityTitle;
                          }
                        })
                      : ""}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-yellow-400 p-4">
            <h4 className="font-bold text-center text-gray-800 text-lg">
              Project Learnings
            </h4>
          </div>
          <div className="p-6">
            <div className="text-sm text-gray-600 space-y-2">
              {learningData.learnings.map((item, index) => {
                console.log({ item });
                return (
                  <>
                    <h4>{item.projectName}</h4>
                    <p className="ml-4">• {item.description}</p>
                  </>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Critical Concerns */}
      <div className="mb-8">
        <div className="bg-yellow-400 p-4 rounded-t-xl">
          <h4 className="font-bold text-center text-gray-800 text-lg">
            Critical concerns & sequence violations
          </h4>
        </div>
        <div className="bg-white border-x border-b border-gray-200 rounded-b-xl shadow-lg p-6">
          <div className="text-sm text-gray-600 space-y-3">
            <div className="flex items-start">
              <span className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">
                !
              </span>
              <div>
                <div className="font-semibold text-red-600">
                  Concrete curing process deviation
                </div>
                <div className="text-gray-600">
                  Insufficient water curing observed in Block B, Level 5
                </div>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">
                !
              </span>
              <div>
                <div className="font-semibold text-orange-600">
                  Material delivery sequence issue
                </div>
                <div className="text-gray-600">
                  Steel reinforcement delivered before concrete approval
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="mb-8">
        <div className="bg-yellow-400 p-4 rounded-t-xl">
          <h4 className="font-bold text-center text-gray-800 text-lg">
            Recommendations for management
          </h4>
        </div>
        <div className="bg-white border-x border-b border-gray-200 rounded-b-xl shadow-lg p-6">
          <div className="space-y-4">
            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold mr-4 mt-0.5 flex-shrink-0">
                1
              </span>
              <span className="text-gray-700 leading-relaxed">
                Implement a "Maker & Checker" system to ensure accountability
                and quality control at critical checkpoints. Houzer is to
                perform a duty of checker and not a maker.
              </span>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold mr-4 mt-0.5 flex-shrink-0">
                2
              </span>
              <span className="text-gray-700 leading-relaxed">
                Immediately deploy an adequate number of skilled manpower as per
                project schedule and workload.
              </span>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold mr-4 mt-0.5 flex-shrink-0">
                3
              </span>
              <span className="text-gray-700 leading-relaxed">
                Strengthen material inspection protocols and ensure proper
                sequencing of deliveries.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Performance Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subcontractor Performance Review */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-blue-600 text-white p-4">
            <h4 className="font-bold text-center text-lg">
              SUBCONTRACTOR PERFORMANCE REVIEW
            </h4>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-6">
                <div className="text-sm font-bold mb-3 text-gray-800">
                  QUALITY OF WORK • RE-WORK • PRODUCTIVITY
                </div>
                <div className="text-xs mb-4 text-gray-600">
                  NCRs ISSUED • REWORK COST [INR] • Performance Rating
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-semibold">
                      5 NCRs
                    </span>
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold">
                      ₹2.5L
                    </span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                      85%
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-xs mr-2 text-gray-600">Rate:</span>
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      Good
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-sm font-bold mb-3 text-gray-800">
                  CIVIL OVERALL RATING
                </div>
                <div className="text-xs mb-4 text-gray-600">
                  Comprehensive performance assessment
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                      Quality: A
                    </span>
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-semibold">
                      Safety: B+
                    </span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                      Timeline: A-
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-xs mr-2 text-gray-600">Overall:</span>
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      Good
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Material Inspection Record */}
        {reportDate ? (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border">
            {/* Header */}
            <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
              <h4 className="font-bold text-lg">
                MATERIAL INSPECTION RECORD (MIR)
              </h4>
              <span className="text-sm">{reportDate}</span>
            </div>

            <div className="p-6">
              {/* Pass Rate + Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Circular Progress */}
                <div className="flex flex-col items-center justify-center">
                  {/* Chart container with proper sizing */}
                  <div className="w-full h-64">
                    <MirPassRatePieChart passRate={mirData.passRate} />
                  </div>
                  <div className="text-xs text-gray-600 mt-2">
                    Overall Pass Rate
                  </div>
                </div>

                {/* Right Side Numbers */}
                <div className="space-y-4 text-sm flex flex-col justify-center">
                  <div className="flex flex-col shadow-md border border-slate-200 rounded-md justify-center items-center">
                    <span className="font-bold text-gray-600 text-[15px]">
                      Total Samples Tested:
                    </span>
                    <span className="font-bold text-green-600 text-lg">
                      {mirData.totalTested}
                    </span>
                  </div>
                  <div className="flex flex-col shadow-md border border-slate-200 rounded-md justify-center items-center">
                    <span className="font-bold text-gray-600 text-[15px]">
                      Non-Conforming Samples:
                    </span>
                    <span className="font-bold text-red-600 text-lg">
                      {mirData.nonConfirming}
                    </span>
                  </div>
                </div>
              </div>
              {/* Test Type Breakdown */}
              <div className="mb-6">
                <h5 className="font-bold text-sm mb-3">Test Type Breakdown</h5>
                <div className="space-y-3">
                  {/* {mirData.breakdownByTestType.map((item, index) => {
                    console.log({ item });
                  })} */}
                  {mirData.breakdownByTestType.map((item, index) => {
                    return (
                      <div className="flex items-center justify-between">
                        <span className="flex items-center text-sm">
                          <span className="mr-2">🧱</span> {item._id}
                        </span>
                        <div className="flex flex-col">
                          <div className="flex items-center space-x-2">
                            <span className="text-green-600 font-semibold">
                              Passed :
                            </span>
                            <span className="text-gray-400">
                              {item.breakdown.map((item, index) => {
                                return item.count;
                              })}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-red-600 font-semibold">
                              Failed :
                            </span>
                            <span className="text-gray-400">
                              {item.breakdown.map((item, index) => {
                                return item.count;
                              })}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Overall Status */}
              {mirData.passRate > 80 ? (
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-green-800 mb-1">
                        Overall Status: Satisfactory
                      </div>

                      <p className="text-xs text-green-700">
                        Refer to detailed test reports for specific values and
                        non-conformities.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-red-50 border border-red-200 p-4 rounded-lg mb-6">
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-red-300 rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <span className=" text-xs">❌</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-red-800 mb-1">
                        Overall Status: Not satisfied
                      </div>

                      <p className="text-xs text-red-700">
                        Refer to detailed test reports for specific values and
                        non-conformities.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Testing Agency & Site */}
              <div className="space-y-2 text-sm mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Testing Agency:</span>
                  <span className="font-medium">3rd Party Lab Name</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Site:</span>
                  <span className="font-medium">Project Name/Location</span>
                </div>
              </div>

              {/* MIR Status Bar */}
              <div>
                <h5 className="text-sm font-bold mb-2">MIR Status</h5>
                <div className="flex justify-between text-xs font-medium mb-2">
                  <span className="text-green-600">Approved</span>
                  <span className="text-yellow-500">TPI Awaited</span>
                  <span className="text-orange-500">On Hold</span>
                  <span className="text-red-600">Rejected</span>
                </div>
                {/* Replace with chart */}
                {console.log("mirData.overall", mirData.overall)}
                <InspectorStatusBarChart
                  reportData={mirData.overall}
                  title="MIR Status"
                  isMirData={true}
                />
              </div>
            </div>
          </div>
        ) : null}

        {/* Activities and Cost Reports */}
        <div className="space-y-6">
          {/* Project Cost Reports for Rework */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-orange-100 border-l-4 border-orange-500 p-4">
              <h4 className="font-bold text-center text-sm text-gray-800">
                PROJECT COST REPORTS (REWORK COSTS)
              </h4>
            </div>
            <div className="p-4">
              <div className="text-sm space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Rework Cost:</span>
                  <span className="font-bold text-red-600">₹4.2L</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">This Month:</span>
                  <span className="font-bold text-orange-600">₹1.8L</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Budget Impact:</span>
                  <span className="font-bold text-gray-800">2.1%</span>
                </div>

                <div className="mt-4">
                  <div className="text-xs font-bold mb-2 text-gray-800">
                    MAJOR COST ITEMS
                  </div>
                  <div className="text-xs space-y-1 text-gray-600">
                    <div>• Concrete patch repairs: ₹2.1L</div>
                    <div>• Steel rework: ₹1.5L</div>
                    <div>• Formwork adjustments: ₹0.6L</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Project Cost Reports by Discipline */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-blue-600 text-white p-4">
              <h4 className="font-bold text-center text-sm">
                COST ANALYSIS BY DISCIPLINE
              </h4>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Civil Works:</span>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">
                    ₹2.8L
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">MEP Works:</span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold">
                    ₹0.9L
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Finishing:</span>
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold">
                    ₹0.5L
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="text-center">
                    <div className="text-xs text-gray-600 mb-1">
                      Cost Efficiency Rating
                    </div>
                    <div className="text-lg font-bold text-green-600">B+</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Activities Ongoing */}
          <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-lg">
            <h4 className="font-bold text-center mb-4 text-gray-800 border-b border-gray-200 pb-2">
              ACTIVITIES ONGOING
            </h4>
            <div className="text-sm space-y-3">
              <div className="flex items-start">
                <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">
                  1
                </span>
                <div>
                  <div className="font-semibold text-gray-800">
                    Concrete Casting - 8th Floor B1
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    Progress: 75% | Est. Completion: July 28
                  </div>
                </div>
              </div>
              <div className="flex items-start">
                <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">
                  2
                </span>
                <div>
                  <div className="font-semibold text-gray-800">
                    Block Works - 4th & 5th Floors B1
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    Progress: 60% | Est. Completion: July 30
                  </div>
                </div>
              </div>
              <div className="flex items-start">
                <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">
                  3
                </span>
                <div>
                  <div className="font-semibold text-gray-800">
                    MEP Rough-in - 6th Floor
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    Progress: 45% | Est. Completion: Aug 2
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDashboard;
