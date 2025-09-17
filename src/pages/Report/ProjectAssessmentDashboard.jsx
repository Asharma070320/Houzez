// import React, { useState, useEffect } from "react";
// import { Bar, Line } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
// } from "chart.js";
// import {
//   Download,
//   TrendingUp,
//   TrendingDown,
//   Calendar,
//   ChevronDown,
// } from "lucide-react";
// import { useProjectAssessmentContext } from "../../contexts/ProjectAssessmentContext";

// // Register ChartJS components
// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend
// );

// const ProjectAssessmentDashboard = () => {
//   const {
//     contractors,
//     selectedContractor,
//     selectedYear,
//     selectedMonth,
//     monthlyScoreData,
//     // dashboardData,
//     loading,
//     contractorLoading,
//     handleContractorChange,
//     handleYearChange,
//     handleMonthChange,
//     getMonthNames,
//     getAvailableYears,
//     getProcessedMonthlyData,
//   } = useProjectAssessmentContext();

//   const [contractorDropdownOpen, setContractorDropdownOpen] = useState(false);
//   const [yearDropdownOpen, setYearDropdownOpen] = useState(false);
//   const [monthDropdownOpen, setMonthDropdownOpen] = useState(false);

//   // Mock assessment items data (you can replace this with API data later)
//   const assessmentItems = [
//     {
//       id: 1,
//       item: "CONQA/LE Control & Verification",
//       threshold: "90%",
//       planned: 100,
//       achieved: 100,
//       performance: "100%",
//       rating: 10.0,
//       weightage: 20,
//       totalScore: 200,
//     },
//     {
//       id: 2,
//       item: "SOCM Closure",
//       threshold: "100%",
//       planned: 23,
//       achieved: 23,
//       performance: "100%",
//       rating: 10.0,
//       weightage: 20,
//       totalScore: 200,
//     },
//     {
//       id: 3,
//       item: "NCR Closure",
//       threshold: "95%",
//       planned: 10,
//       achieved: 7,
//       performance: "70%",
//       rating: 7.0,
//       weightage: 15,
//       totalScore: 105,
//     },
//     {
//       id: 4,
//       item: "WIR (Work Inspection Report) Closure",
//       threshold: "100%",
//       planned: 23,
//       achieved: 23,
//       performance: "100%",
//       rating: 10.0,
//       weightage: 15,
//       totalScore: 150,
//     },
//     {
//       id: 5,
//       item: "Training Completion",
//       threshold: "90%",
//       planned: 5,
//       achieved: 0,
//       performance: "0%",
//       rating: 0.0,
//       weightage: 10,
//       totalScore: 0,
//     },
//     {
//       id: 6,
//       item: "SOP/ITP/MS Issuance",
//       threshold: "100%",
//       planned: 0,
//       achieved: 3,
//       performance: "300%",
//       rating: 5.5,
//       weightage: 10,
//       totalScore: 55,
//     },
//     {
//       id: 7,
//       item: "Good Practices Implemented",
//       threshold: "90%",
//       planned: 0,
//       achieved: 0,
//       performance: "0%",
//       rating: 0.0,
//       weightage: 10,
//       totalScore: 0,
//     },
//   ];

//   // Calculate cumulative rating
//   const cumulativeRating =
//     (assessmentItems.reduce((sum, item) => sum + item.totalScore, 0) /
//       assessmentItems.reduce((sum, item) => sum + item.weightage * 10, 0)) *
//     10;

//   // Bar chart data for rating by criteria
//   const ratingChartData = {
//     labels: assessmentItems.map((item) =>
//       item.item.split(" ").slice(0, 2).join(" ")
//     ),
//     datasets: [
//       {
//         label: "Rating",
//         data: assessmentItems.map((item) => item.rating),
//         backgroundColor: "rgba(71, 85, 105, 0.8)",
//         borderColor: "rgba(71, 85, 105, 1)",
//         borderWidth: 1,
//         borderRadius: 4,
//       },
//     ],
//   };

//   const ratingChartOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: {
//         display: false,
//       },
//       title: {
//         display: false,
//       },
//     },
//     scales: {
//       y: {
//         beginAtZero: true,
//         max: 10,
//         grid: {
//           display: true,
//           color: "rgba(0, 0, 0, 0.1)",
//         },
//         ticks: {
//           stepSize: 2,
//         },
//       },
//       x: {
//         grid: {
//           display: false,
//         },
//         ticks: {
//           maxRotation: 45,
//           minRotation: 0,
//           font: {
//             size: 10,
//           },
//         },
//       },
//     },
//   };

//   // Monthly trend line chart data
//   const processedMonthlyData = getProcessedMonthlyData();
//   const monthlyTrendData = {
//     labels: [
//       "Jan",
//       "Feb",
//       "Mar",
//       "Apr",
//       "May",
//       "Jun",
//       "Jul",
//       "Aug",
//       "Sep",
//       "Oct",
//       "Nov",
//       "Dec",
//     ],
//     datasets: [
//       {
//         label: "Score",
//         data: monthlyScoreData.map((item) => item.finalScore || 0),
//         borderColor: "rgba(71, 85, 105, 1)",
//         backgroundColor: "rgba(71, 85, 105, 0.1)",
//         borderWidth: 2,
//         tension: 0.4,
//         pointBackgroundColor: "rgba(71, 85, 105, 1)",
//         pointBorderColor: "#fff",
//         pointBorderWidth: 2,
//         pointRadius: 4,
//       },
//     ],
//   };

//   // const handleDownloadPDF = () => {
//   //   console.log("Downloading PDF report...");
//   //   // Implement PDF download functionality
//   // };

//   if (contractorLoading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading contractors...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-4">
//       {/* Header */}
//       <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
//         <div className="flex justify-between items-center">
//           <div>
//             <div className="flex items-center mb-2">
//               <div>
//                 <h1 className="text-2xl font-bold text-gray-800">
//                   Management Dashboard
//                 </h1>
//                 <p className="text-gray-600">PROJECT RATING ASSESSMENT</p>
//               </div>
//             </div>
//           </div>
//           <div className="flex items-center space-x-4">
//             <div className="text-right">
//               <p className="text-sm text-gray-600">Contractor Performance</p>
//               <p className="text-lg font-semibold text-gray-800">Rating</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Contractor and Year Selection */}
//       <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
//         <h2 className="text-lg font-semibold text-gray-800 mb-4">
//           Admin - Contractor Performance
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
//           {/* Contractor Dropdown */}
//           <div className="relative">
//             <label className="block text-sm text-gray-600 mb-1">
//               Select Contractor
//             </label>
//             <div className="relative">
//               <button
//                 onClick={() =>
//                   setContractorDropdownOpen(!contractorDropdownOpen)
//                 }
//                 className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-left text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               >
//                 <span className="block truncate">
//                   {selectedContractor
//                     ? selectedContractor.name
//                     : "Select Contractor"}
//                 </span>
//                 <ChevronDown className="absolute right-2 top-2.5 h-4 w-4 text-gray-400" />
//               </button>

//               {contractorDropdownOpen && (
//                 <div className="absolute z-10 mt-1 w-full bg-white shadow-lg border border-gray-300 rounded-md py-1">
//                   {contractors.map((contractor) => (
//                     <button
//                       key={contractor._id}
//                       onClick={() => {
//                         handleContractorChange(contractor);
//                         setContractorDropdownOpen(false);
//                       }}
//                       className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
//                     >
//                       {contractor.name}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Year Dropdown */}
//           <div className="relative">
//             <label className="block text-sm text-gray-600 mb-1">
//               Select Year
//             </label>
//             <div className="relative">
//               <button
//                 onClick={() => setYearDropdownOpen(!yearDropdownOpen)}
//                 className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-left text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               >
//                 <span className="block truncate">{selectedYear}</span>
//                 <ChevronDown className="absolute right-2 top-2.5 h-4 w-4 text-gray-400" />
//               </button>

//               {yearDropdownOpen && (
//                 <div className="absolute z-10 mt-1 w-full bg-white shadow-lg border border-gray-300 rounded-md py-1">
//                   {getAvailableYears().map((year) => (
//                     <button
//                       key={year}
//                       onClick={() => {
//                         handleYearChange(year);
//                         setYearDropdownOpen(false);
//                       }}
//                       className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
//                     >
//                       {year}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//           {/* Month Dropdown */}
//           <div className="relative">
//             <label className="block text-sm text-gray-600 mb-1">
//               Select Month
//             </label>
//             <div className="relative">
//               <button
//                 onClick={() => setMonthDropdownOpen(!monthDropdownOpen)}
//                 className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-left text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               >
//                 <span className="block truncate">{selectedMonth}</span>
//                 <ChevronDown className="absolute right-2 top-2.5 h-4 w-4 text-gray-400" />
//               </button>

//               {monthDropdownOpen && (
//                 <div className="absolute z-10 mt-1 w-full bg-white shadow-lg border border-gray-300 rounded-md py-1 max-h-60 overflow-y-auto">
//                   {getMonthNames().map((month) => (
//                     <button
//                       key={month}
//                       onClick={() => {
//                         handleMonthChange(month);
//                         setMonthDropdownOpen(false);
//                       }}
//                       className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
//                     >
//                       {month}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Project Info */}
//           <div>
//             <label className="block text-sm text-gray-600 mb-1">
//               Project Name
//             </label>
//             <p className="text-sm font-medium text-gray-800">Name Here</p>
//           </div>
//           <div>
//             <label className="block text-sm text-gray-600 mb-1">
//               Project Location
//             </label>
//             <p className="text-sm font-medium text-gray-800">Location Here</p>
//           </div>
//           <div>
//             <label className="block text-sm text-gray-600 mb-1">
//               Project Progress %
//             </label>
//             <p className="text-sm font-medium text-gray-800">0%</p>
//           </div>
//           <div>
//             <label className="block text-sm text-gray-600 mb-1">
//               Assessment Date
//             </label>
//             <div className="flex items-center space-x-2">
//               <Calendar className="w-4 h-4 text-gray-500" />
//               <p className="text-sm font-medium text-gray-800">Date</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Show content only when contractor is selected */}
//       {!selectedContractor ? (
//         <div className="bg-white rounded-lg shadow-sm p-12 text-center">
//           <div className="text-gray-400 mb-4">
//             <TrendingUp className="w-16 h-16 mx-auto" />
//           </div>
//           <h3 className="text-xl font-semibold text-gray-600 mb-2">
//             Select a Contractor
//           </h3>
//           <p className="text-gray-500">
//             Please select a contractor from the dropdown above to view the
//             assessment dashboard.
//           </p>
//         </div>
//       ) : loading ? (
//         <div className="bg-white rounded-lg shadow-sm p-12 text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading assessment data...</p>
//         </div>
//       ) : (
//         <>
//           {/* Key Metrics */}
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
//             {/* Overall Rating */}
//             <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//               <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                 Overall Rating
//               </h3>
//               <div className="text-4xl font-bold text-blue-600 mb-2">
//                 0.0/10
//               </div>
//               <div className="flex items-center justify-center space-x-1">
//                 <TrendingUp className="w-4 h-4 text-green-500" />
//                 <span className="text-sm text-green-600">
//                   Based on monthly data
//                 </span>
//               </div>
//             </div>

//             {/* Completion Stats */}
//             <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//               <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                 Completion
//               </h3>
//               <div className="text-4xl font-bold text-green-600 mb-2">10%</div>
//               <div className="text-sm text-gray-600">Overall Tasks</div>
//             </div>

//             <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//               <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                 On Track
//               </h3>
//               <div className="text-4xl font-bold text-yellow-600 mb-2">0%</div>
//               <div className="text-sm text-gray-600">Tasks on Schedule</div>
//             </div>

//             <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//               <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                 Delayed
//               </h3>
//               <div className="text-4xl font-bold text-red-600 mb-2">10%</div>
//               <div className="text-sm text-gray-600">Overdue Tasks</div>
//             </div>
//           </div>

//           {/* Charts Section */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//             {/* Rating by Criteria Chart */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                 Rating by Criteria
//               </h3>
//               <div className="h-64">
//                 <Bar data={ratingChartData} options={ratingChartOptions} />
//               </div>
//             </div>

//             {/* Monthly Trend */}
//             <div className="bg-white rounded-lg shadow-sm p-6">
//               <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                 Monthly Trend ({selectedYear})
//               </h3>
//               <div className="h-64">
//                 <Line
//                   data={monthlyTrendData}
//                   options={{
//                     responsive: true,
//                     maintainAspectRatio: false,
//                     plugins: {
//                       legend: {
//                         display: false,
//                       },
//                       title: {
//                         display: false,
//                       },
//                     },
//                     scales: {
//                       y: {
//                         beginAtZero: true,
//                         max: 10,
//                         grid: {
//                           display: true,
//                           color: "rgba(0, 0, 0, 0.1)",
//                         },
//                         ticks: {
//                           stepSize: 2,
//                         },
//                       },
//                       x: {
//                         grid: {
//                           display: false,
//                         },
//                         ticks: {
//                           maxRotation: 0,
//                         },
//                       },
//                     },
//                   }}
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Assessment Details Table */}
//           <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
//             <div className="p-6 border-b border-gray-200">
//               <h3 className="text-lg font-semibold text-gray-800">
//                 PROJECT RATING ASSESSMENT
//               </h3>
//             </div>
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Sr.
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Item Description
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Threshold
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       X
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Y
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Performance %
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Rating
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Weightage %
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Total Score
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {/* {assessmentItems.map((item, index) => ( */}
//                   <tr
//                     // key={item.id}
//                     className={2 % 2 === 0 ? "bg-white" : "bg-gray-50"}
//                   >
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                       {/* {item.id} */} 1
//                     </td>
//                     <td className="px-6 py-4 text-sm text-gray-900">
//                       {/* {item.item} */} item name
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                       {/* {item.threshold} */} 100%
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                       {/* {item.planned} */} 12
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                       {/* {item.achieved} */} 6
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                       <span
//                         className={`px-2 py-1 rounded-full text-xs font-semibold ${
//                           parseFloat(100) >= 90
//                             ? "bg-green-100 text-green-800"
//                             : parseFloat(100) >= 70
//                             ? "bg-yellow-100 text-yellow-800"
//                             : "bg-red-100 text-red-800"
//                         }`}
//                       >
//                         {/* {item.performance} */}100%
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">
//                       {/* {item.rating} */}12
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                       {/* {item.weightage} */}20
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">
//                       {/* {item.totalScore} */}59
//                     </td>
//                   </tr>
//                   {/* ))} */}
//                   <tr className="bg-blue-50 border-t-2 border-blue-200">
//                     <td
//                       colSpan="8"
//                       className="px-6 py-4 text-sm font-bold text-gray-900"
//                     >
//                       Cumulative Rating
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-600">
//                       {/* {cumulativeRating.toFixed(1)} */}5.6
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </>
//       )}

//       {/* Bottom Company Info */}
//       <div className="bg-white rounded-lg shadow-sm p-6">
//         <div className="flex justify-between items-center">
//           <div>
//             <h3 className="text-lg font-semibold text-gray-800">
//               PROJECT RATING ASSESSMENT
//             </h3>
//             <p className="text-gray-600 text-sm mt-1">
//               Assessment for{" "}
//               {selectedContractor
//                 ? selectedContractor.name
//                 : "Selected Contractor"}
//             </p>
//           </div>
//           {/* <div className="text-right">
//             <div className="text-2xl font-bold text-blue-600">Houzer</div>
//             <p className="text-sm text-gray-600">Quality Management System</p>
//           </div> */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProjectAssessmentDashboard;

import React, { useState, useEffect } from "react";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  Download,
  TrendingUp,
  TrendingDown,
  Calendar,
  ChevronDown,
} from "lucide-react";
import { useProjectAssessmentContext } from "../../contexts/ProjectAssessmentContext";
import { useLocation, useSearchParams } from "react-router";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const ProjectAssessmentDashboard = () => {
  const {
    contractors,
    selectedContractor,
    selectedYear,
    selectedMonth,
    monthlyScoreData,
    performanceData,
    loading,
    contractorLoading,
    performanceLoading,
    handleContractorChange,
    handleYearChange,
    handleMonthChange,
    getMonthNames,
    getAvailableYears,
    getProcessedMonthlyData,
  } = useProjectAssessmentContext();
  const location = useLocation();
  const { row, project } = location.state || {};
  console.log({ project });
  console.log({ project });

  const [contractorDropdownOpen, setContractorDropdownOpen] = useState(false);
  const [yearDropdownOpen, setYearDropdownOpen] = useState(false);
  const [monthDropdownOpen, setMonthDropdownOpen] = useState(false);
  console.log({ performanceData });
  // Add safe access with fallbacks
  const [searchParams] = useSearchParams();
  const projectName = searchParams.get("projectName") || "Unknown Project";
  const projectLocation = searchParams.get("location") || "Unknown Location";

  // Process performance data for table display
  const processPerformanceData = () => {
    const itemNames = {
      socmClosures: "SOCM Closure",
      ncrClosures: "NCR Closure",
      wirClosures: "WIR (Work Inspection Request) Closure",
      trainingCompletion: "Training Completion",
      goodPractices: "Good Practices Implemented",
      learningsShared: "Learnings Shared",
    };

    return performanceData.map((item, index) => {
      const key = Object.keys(item)[0];
      const data = item[key];

      return {
        id: index + 1,
        item: itemNames[key] || key,
        required: data.required,
        threshold: `${data.threshold}%`,
        planned: data.planned,
        achieved: data.achieved,
        performance: `${data.performancePercentage}%`,
        rating: data.rating,
        weightage: data.weightage,
        totalScore: data.weightedaverage,
      };
    });
  };

  const assessmentItems = processPerformanceData();
  console.log({ assessmentItems });

  // Calculate cumulative rating from API data
  const cumulativeRating = performanceData.reduce((sum, item) => {
    const key = Object.keys(item)[0];
    return sum + item[key].weightedaverage;
  }, 0);

  // Bar chart data for rating by criteria
  const ratingChartData = {
    labels: performanceData.map((item) => {
      const key = Object.keys(item)[0];
      const itemNames = {
        socmClosures: "SOCM",
        ncrClosures: "NCR",
        wirClosures: "WIR",
        trainingCompletion: "Training",
        goodPractices: "Good Practices",
        learningsShared: "Learnings",
      };
      return itemNames[key] || key;
    }),
    datasets: [
      {
        label: "Rating",
        data: performanceData.map((item) => {
          const key = Object.keys(item)[0];
          return item[key].rating;
        }),
        backgroundColor: "rgba(71, 85, 105, 0.8)",
        borderColor: "rgba(71, 85, 105, 1)",
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const ratingChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          display: true,
          color: "rgba(0, 0, 0, 0.1)",
        },
        ticks: {
          stepSize: 10,
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          maxRotation: 45,
          minRotation: 0,
          font: {
            size: 10,
          },
        },
      },
    },
  };

  // Monthly trend line chart data
  const monthlyTrendData = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    datasets: [
      {
        label: "Score",
        data: monthlyScoreData.map((item) => item.finalScore || 0),
        borderColor: "rgba(71, 85, 105, 1)",
        backgroundColor: "rgba(71, 85, 105, 0.1)",
        borderWidth: 2,
        tension: 0.4,
        pointBackgroundColor: "rgba(71, 85, 105, 1)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 4,
      },
    ],
  };

  if (contractorLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading contractors...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-center mb-2">
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  Management Dashboard
                </h1>
                <p className="text-gray-600">PROJECT RATING ASSESSMENT</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">Contractor Performance</p>
              <p className="text-lg font-semibold text-gray-800">Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contractor and Year Selection */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Admin - Contractor Performance
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {/* Contractor Dropdown */}
          <div className="relative">
            <label className="block text-sm text-gray-600 mb-1">
              Select Contractor
            </label>
            <div className="relative">
              <button
                onClick={() =>
                  setContractorDropdownOpen(!contractorDropdownOpen)
                }
                className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-left text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <span className="block truncate">
                  {selectedContractor
                    ? selectedContractor.name
                    : "Select Contractor"}
                </span>
                <ChevronDown className="absolute right-2 top-2.5 h-4 w-4 text-gray-400" />
              </button>

              {contractorDropdownOpen && (
                <div className="absolute z-10 mt-1 w-full bg-white shadow-lg border border-gray-300 rounded-md py-1">
                  {contractors.map((contractor) => (
                    <button
                      key={contractor._id}
                      onClick={() => {
                        handleContractorChange(contractor);
                        setContractorDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                    >
                      {contractor.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Year Dropdown */}
          <div className="relative">
            <label className="block text-sm text-gray-600 mb-1">
              Select Year
            </label>
            <div className="relative">
              <button
                onClick={() => setYearDropdownOpen(!yearDropdownOpen)}
                className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-left text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <span className="block truncate">{selectedYear}</span>
                <ChevronDown className="absolute right-2 top-2.5 h-4 w-4 text-gray-400" />
              </button>

              {yearDropdownOpen && (
                <div className="absolute z-10 mt-1 w-full bg-white shadow-lg border border-gray-300 rounded-md py-1">
                  {getAvailableYears().map((year) => (
                    <button
                      key={year}
                      onClick={() => {
                        handleYearChange(year);
                        setYearDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                    >
                      {year}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Month Dropdown */}
          <div className="relative">
            <label className="block text-sm text-gray-600 mb-1">
              Select Month
            </label>
            <div className="relative">
              <button
                onClick={() => setMonthDropdownOpen(!monthDropdownOpen)}
                className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-left text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <span className="block truncate">{selectedMonth}</span>
                <ChevronDown className="absolute right-2 top-2.5 h-4 w-4 text-gray-400" />
              </button>

              {monthDropdownOpen && (
                <div className="absolute z-10 mt-1 w-full bg-white shadow-lg border border-gray-300 rounded-md py-1 max-h-60 overflow-y-auto">
                  {getMonthNames().map((month) => (
                    <button
                      key={month}
                      onClick={() => {
                        handleMonthChange(month);
                        setMonthDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                    >
                      {month}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Project Info */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Project Name
            </label>
            <p className="text-sm font-medium text-gray-800">{projectName}</p>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Project Location
            </label>
            <p className="text-sm font-medium text-gray-800">
              {projectLocation}
            </p>
          </div>
          {/* <div>
            <label className="block text-sm text-gray-600 mb-1">
              Project Progress %
            </label>
            <p className="text-sm font-medium text-gray-800">0%</p>
          </div> */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Assessment Date
            </label>
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-gray-500" />
              <p className="text-sm font-medium text-gray-800">
                {selectedMonth}/{selectedYear}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Show content only when contractor is selected */}
      {!selectedContractor ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <div className="text-gray-400 mb-4">
            <TrendingUp className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            Select a Contractor
          </h3>
          <p className="text-gray-500">
            Please select a contractor from the dropdown above to view the
            assessment dashboard.
          </p>
        </div>
      ) : loading || performanceLoading ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading assessment data...</p>
        </div>
      ) : (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {/* Overall Rating */}
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Overall Rating
              </h3>
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {cumulativeRating.toFixed(1)}/10
              </div>
              <div className="flex items-center justify-center space-x-1">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-600">
                  Based on monthly data
                </span>
              </div>
            </div>

            {/* Completion Stats */}
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Completion
              </h3>
              <div className="text-4xl font-bold text-green-600 mb-2">10%</div>
              <div className="text-sm text-gray-600">Overall Tasks</div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                On Track
              </h3>
              <div className="text-4xl font-bold text-yellow-600 mb-2">0%</div>
              <div className="text-sm text-gray-600">Tasks on Schedule</div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Delayed
              </h3>
              <div className="text-4xl font-bold text-red-600 mb-2">10%</div>
              <div className="text-sm text-gray-600">Overdue Tasks</div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Rating by Criteria Chart */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Rating by Criteria
              </h3>
              <div className="h-64">
                <Bar data={ratingChartData} options={ratingChartOptions} />
              </div>
            </div>

            {/* Monthly Trend */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Monthly Trend ({selectedYear})
              </h3>
              <div className="h-64">
                <Line
                  data={monthlyTrendData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        display: false,
                      },
                      title: {
                        display: false,
                      },
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                        max: 10,
                        grid: {
                          display: true,
                          color: "rgba(0, 0, 0, 0.1)",
                        },
                        ticks: {
                          stepSize: 2,
                        },
                      },
                      x: {
                        grid: {
                          display: false,
                        },
                        ticks: {
                          maxRotation: 0,
                        },
                      },
                    },
                  }}
                />
              </div>
            </div>
          </div>

          {/* Assessment Details Table */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">
                PROJECT RATING ASSESSMENT
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sr.
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Item Description
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Required
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Threshold
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Planned(X)
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Achieved(Y)
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Performance%
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Rating
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Weightage%
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total Score
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {assessmentItems.map((item, index) => (
                    <tr
                      key={item.id}
                      className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.id}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {item.item}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.required}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.threshold}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.planned}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.achieved}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            parseFloat(item.performance) >= 90
                              ? "bg-green-100 text-green-800"
                              : parseFloat(item.performance) >= 70
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {item.performance}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">
                        {item.rating}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.weightage}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">
                        {item.totalScore}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-blue-50 border-t-2 border-blue-200">
                    <td
                      colSpan="9"
                      className="px-6 py-4 text-sm font-bold text-gray-900"
                    >
                      Cumulative Rating
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-600">
                      {cumulativeRating.toFixed(1)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Bottom Company Info */}
      {/* <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              PROJECT RATING ASSESSMENT
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              Assessment for{" "}
              {selectedContractor
                ? selectedContractor.name
                : "Selected Contractor"}
            </p>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default ProjectAssessmentDashboard;
