import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const Progress = () => {
  const progressData = {
    labels: ["January", "February", "March", "April", "May"],
    datasets: [
      {
        label: "Courses Completed",
        data: [1, 2, 3, 5, 8],
        borderColor: "#10b981",
        backgroundColor: "#10b981",
        tension: 0.4,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
        labels: {
          color: "#4B5563", // Tailwind gray-600
          font: {
            size: 14,
            weight: "500",
          },
        },
      },
      tooltip: {
        backgroundColor: "#111827", // Tailwind gray-900
        titleColor: "#ffffff",
        bodyColor: "#ffffff",
        borderColor: "#10b981",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#6B7280", // Tailwind gray-500
        },
        grid: {
          display: false,
        },
      },
      y: {
        ticks: {
          color: "#6B7280",
        },
        grid: {
          color: "#E5E7EB", // Tailwind gray-200
        },
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-6">
        <div className="flex justify-between items-center border-b pb-4">
          <h1 className="text-2xl font-semibold text-gray-800">Course Progress</h1>
          <span className="text-sm text-gray-500">2024 - 2025</span>
        </div>
        <div>
          <Line data={progressData} options={options} />
        </div>
      </div>
    </div>
  );
};

export default Progress;
