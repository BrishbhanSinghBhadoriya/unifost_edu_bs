import React from "react";

const MyCourses = () => {
  const courses = [
    { name: "Web Development", status: "Completed" },
    { name: "Data Science", status: "In Progress" },
    { name: "Machine Learning", status: "Pending" },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "Completed":
        return "text-green-600 bg-green-100";
      case "In Progress":
        return "text-yellow-600 bg-yellow-100";
      case "Pending":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold text-gray-800 mb-8">My Courses</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-medium text-gray-800 mb-3">
                {course.name}
              </h2>
              <span
                className={`inline-block px-4 py-1 rounded-full text-sm font-semibold ${getStatusStyle(
                  course.status
                )}`}
              >
                {course.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyCourses;
