// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
// } from 'chart.js';
// import { Bar } from 'react-chartjs-2';

// // Register ChartJS components
// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend
// );

// const BarChart = ({
//   data,
//   title = 'Bar Chart',
//   backgroundColor = 'rgba(53, 162, 235, 0.8)',
//   borderColor = 'rgba(53, 162, 235, 1)',
//   showGrid = true,
//   maintainAspectRatio = true
// }) => {
//   // Default data
//   const defaultData = {
//     labels: ['January', 'February', 'March', 'April', 'May'],
//     datasets: [
//       {
//         label: 'Sales',
//         data: [65, 59, 80, 81, 56],
//         backgroundColor: 'rgba(75, 192, 192, 0.8)',
//         borderColor: 'rgba(75, 192, 192, 1)',
//         borderWidth: 1,
//       },
//     ],
//   };

//   const chartData = data || defaultData;

//   const options = {
//     responsive: true,
//     maintainAspectRatio: maintainAspectRatio,
//     plugins: {
//       legend: {
//         position: 'top',
//       },
//       title: {
//         display: true,
//         text: title,
//         font: {
//           size: 18,
//           weight: 'bold'
//         }
//       },
//       tooltip: {
//         backgroundColor: 'rgba(255, 255, 255, 0.95)',
//         titleColor: '#000',
//         bodyColor: '#000',
//         borderColor: '#e2e8f0',
//         borderWidth: 1,
//         padding: 12,
//         cornerRadius: 8,
//         displayColors: true,
//         callbacks: {
//           label: function(context) {
//             return `${context.dataset.label}: ${context.parsed.y}`;
//           }
//         }
//       }
//     },
//     scales: {
//       y: {
//         beginAtZero: true,
//         grid: {
//           display: showGrid,
//           color: 'rgba(0, 0, 0, 0.1)'
//         }
//       },
//       x: {
//         grid: {
//           display: showGrid,
//           color: 'rgba(0, 0, 0, 0.1)'
//         }
//       }
//     },
//     animation: {
//       duration: 1000,
//       easing: 'easeOutQuart'
//     }
//   };

//   return (
//     <div style={{
//       width: '100%',
//       height: '400px',
//       padding: '20px',
//       backgroundColor: 'white',
//       borderRadius: '12px',
//       boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
//     }}>
//       <Bar data={chartData} options={options} />
//     </div>
//   );
// };

// export default BarChart;

import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// Category-wise Inspection Count Bar Chart
export const CategoryBarChart = ({
  reportData,
  title = "Inspections by Category",
}) => {
  if (!reportData?.reportCountAccorCats) return null;

  const data = {
    labels: reportData.reportCountAccorCats.map((item) => item.categoryName),
    datasets: [
      {
        label: "Total Inspections",
        data: reportData.reportCountAccorCats.map((item) => item.totalCount),
        backgroundColor: "rgba(75, 192, 192, 0.8)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: title,
        font: {
          size: 14,
          weight: "bold",
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: true,
          color: "rgba(0, 0, 0, 0.1)",
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md h-64">
      <Bar data={data} options={options} />
    </div>
  );
};

// Sub-category-wise Inspection Count Bar Chart
export const SubCategoryBarChart = ({
  reportData,
  title = "Inspections by Sub-Category",
}) => {
  if (!reportData?.reportCountAccorSubCats) return null;

  const data = {
    labels: reportData.reportCountAccorSubCats.map(
      (item) => item.subCategoryName
    ),
    datasets: [
      {
        label: "Total Inspections",
        data: reportData.reportCountAccorSubCats.map((item) => item.totalCount),
        backgroundColor: "rgba(255, 159, 64, 0.8)",
        borderColor: "rgba(255, 159, 64, 1)",
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: title,
        font: {
          size: 14,
          weight: "bold",
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: true,
          color: "rgba(0, 0, 0, 0.1)",
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          maxRotation: 45,
          minRotation: 0,
        },
      },
    },
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md h-64">
      <Bar data={data} options={options} />
    </div>
  );
};

// Inspector Status Count Bar Chart
export const InspectorStatusBarChart = ({
  reportData,
  title = "Inspector Status Count",
  isMirData = false,
}) => {
  // Handle MIR data structure - array with one object containing status counts
  if (
    isMirData &&
    reportData &&
    Array.isArray(reportData) &&
    reportData.length > 0
  ) {
    const statusData = reportData[0]; // Get the first object in the array

    const data = {
      labels: ["Approved", "Rejected", "Hold", "Pending"],
      datasets: [
        {
          label: "Count",
          data: [
            statusData.approved || 0,
            statusData.rejected || 0,
            statusData.hold || 0,
            statusData.pending || 0,
          ],
          backgroundColor: [
            "rgba(34, 197, 94, 0.8)", // Green for approved
            "rgba(239, 68, 68, 0.8)", // Red for rejected
            "rgba(156, 163, 175, 0.8)", // Gray for hold
            "rgba(234, 179, 8, 0.8)", // Yellow for pending
          ],
          borderColor: [
            "rgba(34, 197, 94, 1)",
            "rgba(239, 68, 68, 1)",
            "rgba(156, 163, 175, 1)",
            "rgba(234, 179, 8, 1)",
          ],
          borderWidth: 2,
          borderRadius: 6,
        },
      ],
    };

    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "top",
        },
        title: {
          display: true,
          text: title,
          font: {
            size: 14,
            weight: "bold",
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            display: true,
            color: "rgba(0, 0, 0, 0.1)",
          },
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
    };

    return (
      <div className="bg-white p-4 rounded-lg shadow-md h-64">
        <Bar data={data} options={options} />
      </div>
    );
  }

  // Handle original WIR data structure
  if (!reportData?.inspectorStatusCount?.[0]) return null;

  const statusData = reportData.inspectorStatusCount[0];

  const data = {
    labels: ["Approved", "Pending", "Rejected", "Hold"],
    datasets: [
      {
        label: "Count",
        data: [
          statusData.approved,
          statusData.pending,
          statusData.rejected,
          statusData.hold,
        ],
        backgroundColor: [
          "rgba(34, 197, 94, 0.8)", // Green for approved
          "rgba(234, 179, 8, 0.8)", // Yellow for pending
          "rgba(239, 68, 68, 0.8)", // Red for rejected
          "rgba(156, 163, 175, 0.8)", // Gray for hold
        ],
        borderColor: [
          "rgba(34, 197, 94, 1)",
          "rgba(234, 179, 8, 1)",
          "rgba(239, 68, 68, 1)",
          "rgba(156, 163, 175, 1)",
        ],
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: title,
        font: {
          size: 14,
          weight: "bold",
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: true,
          color: "rgba(0, 0, 0, 0.1)",
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md h-64">
      <Bar data={data} options={options} />
    </div>
  );
};

// Inspector Status Percentage Pie Chart
export const InspectorStatusPieChart = ({
  reportData,
  title = "Inspector Status Distribution",
}) => {
  if (!reportData?.inspectorStatusPercentage?.[0]) return null;

  const statusData = reportData.inspectorStatusPercentage[0];
  const passedPercentage = statusData.approved || 0;
  const failedPercentage = statusData.failed || 0;
  const remainingPercentage = 100 - (passedPercentage + failedPercentage);

  const data = {
    labels: ["Approved", "Failed", "Other"],
    datasets: [
      {
        label: "Percentage",
        data: [passedPercentage, failedPercentage, remainingPercentage],
        backgroundColor: [
          "rgba(34, 197, 94, 0.8)", // Green for approved
          "rgba(239, 68, 68, 0.8)", // Red for failed
          "rgba(156, 163, 175, 0.8)", // Gray for other
        ],
        borderColor: [
          "rgba(34, 197, 94, 1)",
          "rgba(239, 68, 68, 1)",
          "rgba(156, 163, 175, 1)",
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right",
      },
      title: {
        display: true,
        text: title,
        font: {
          size: 14,
          weight: "bold",
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.label}: ${context.parsed}%`;
          },
        },
      },
    },
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md h-64">
      <Pie data={data} options={options} />
    </div>
  );
};

export const MirPassRatePieChart = ({ passRate, title = "MIR Pass Rate" }) => {
  const data = {
    labels: ["Passed", "Failed"],
    datasets: [
      {
        label: "Percentage",
        data: [passRate, 100 - passRate],
        backgroundColor: [
          "rgba(34, 197, 94, 0.8)", // Green for passed
          "rgba(239, 68, 68, 0.8)", // Red for failed
        ],
        borderColor: ["rgba(34, 197, 94, 1)", "rgba(239, 68, 68, 1)"],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "bottom",
      },
      title: {
        display: true,
        text: title,
        font: {
          size: 14,
          weight: "bold",
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.label}: ${context.parsed.toFixed(1)}%`;
          },
        },
      },
    },
  };

  return (
    <div className="bg-white p-4 rounded-lg  w-full h-full">
      <Pie data={data} options={options} />
    </div>
  );
};
// Original BarChart component (kept for backward compatibility)
const BarChart = ({
  data,
  title = "Bar Chart",
  backgroundColor = "rgba(53, 162, 235, 0.8)",
  borderColor = "rgba(53, 162, 235, 1)",
  showGrid = true,
  maintainAspectRatio = true,
}) => {
  // Default data
  const defaultData = {
    labels: ["January", "February", "March", "April", "May"],
    datasets: [
      {
        label: "Sales",
        data: [65, 59, 80, 81, 56],
        backgroundColor: "rgba(75, 192, 192, 0.8)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  };

  const chartData = data || defaultData;

  const options = {
    responsive: true,
    maintainAspectRatio: maintainAspectRatio,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: title,
        font: {
          size: 18,
          weight: "bold",
        },
      },
      tooltip: {
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        titleColor: "#000",
        bodyColor: "#000",
        borderColor: "#e2e8f0",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          label: function (context) {
            return `${context.dataset.label}: ${context.parsed.y}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: showGrid,
          color: "rgba(0, 0, 0, 0.1)",
        },
      },
      x: {
        grid: {
          display: showGrid,
          color: "rgba(0, 0, 0, 0.1)",
        },
      },
    },
    animation: {
      duration: 1000,
      easing: "easeOutQuart",
    },
  };

  return (
    <div
      style={{
        width: "100%",
        height: "400px",
        padding: "20px",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      }}
    >
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default BarChart;
