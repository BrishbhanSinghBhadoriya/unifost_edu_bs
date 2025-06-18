import React, { useState } from 'react';

const CourseSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const courses = [
    { title: "MBA", desc: "Master leadership, management & business skills.", badge: "Trending", color: "bg-red-500" },
    { title: "BBA", desc: "Strong foundation in business and management.", badge: "Popular", color: "bg-yellow-400 text-black" },
    { title: "BA", desc: "Explore humanities, arts and social sciences.", badge: "New", color: "bg-green-500" },
    { title: "BCA", desc: "Learn programming, software and IT fundamentals.", badge: "", color: "" },
    { title: "MCA", desc: "Advanced computing and tech skills for the future.", badge: "Recommended", color: "bg-purple-600" },
    { title: "M.Com", desc: "Master commerce, finance and accounting expertise.", badge: "", color: "" },
  ];

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="bg-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-blue-800 mb-6">Search Your Course</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
          Start typing to explore top online degree courses.
        </p>

        <div className="w-full max-w-xl mx-auto mb-12">
          <input
            type="text"
            placeholder="Search MBA, BCA, MCA..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 py-3 text-lg rounded-full border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filteredCourses.map((course, index) => (
            <div
              key={index}
              className="relative bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition text-center"
            >
              {course.badge && (
                <div className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full text-white ${course.color}`}>
                  {course.badge}
                </div>
              )}
              <h3 className="text-2xl font-bold text-blue-700 mb-3">{course.title}</h3>
              <p className="text-gray-600">{course.desc}</p>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <p className="text-gray-500 mt-8">
            No courses found for "<span className="font-semibold">{searchQuery}</span>"
          </p>
        )}
      </div>
    </section>
  );
};

export default CourseSearch;
