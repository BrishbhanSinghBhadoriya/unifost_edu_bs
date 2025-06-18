import React from "react";
import { Line, Pie } from "react-chartjs-2";
import { Link } from "react-router-dom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

const Dashboard = () => {
  // Dummy data for charts
  const lineData = {
    labels: ["January", "February", "March", "April", "May"],
    datasets: [
      {
        label: "Progress",
        data: [65, 59, 80, 81, 56],
        fill: false,
        borderColor: "#3b82f6",
        tension: 0.4
      }
    ]
  };

  const pieData = {
    labels: ["Completed", "In Progress", "Pending"],
    datasets: [
      {
        label: "Courses",
        data: [10, 5, 2],
        backgroundColor: ["#10b981", "#f59e0b", "#ef4444"],
        hoverOffset: 4
      }
    ]
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg p-5 min-h-screen">
        <h2 className="text-2xl font-bold text-blue-600 mb-8">Student Panel</h2>
        <ul className="space-y-6">
          <li>
            <Link
              to="/dashboard"
              className="text-gray-700 hover:text-blue-500 font-medium block"
            >
              📊 Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard/courses"
              className="text-gray-700 hover:text-blue-500 font-medium block"
            >
              🎓 My Courses
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard/progress"
              className="text-gray-700 hover:text-blue-500 font-medium block"
            >
              📈 Progress
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard/settings"
              className="text-gray-700 hover:text-blue-500 font-medium block"
            >
              ⚙️ Settings
            </Link>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <div className="bg-white p-3 rounded-full shadow-md cursor-pointer">
            🔔
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Total Courses
            </h3>
            <p className="text-2xl font-bold text-blue-600">12</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Completed Courses
            </h3>
            <p className="text-2xl font-bold text-green-500">8</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Certificates Earned
            </h3>
            <p className="text-2xl font-bold text-purple-500">5</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Progress Over Time
            </h3>
            <Line data={lineData} />
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Course Status
            </h3>
            <Pie data={pieData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
