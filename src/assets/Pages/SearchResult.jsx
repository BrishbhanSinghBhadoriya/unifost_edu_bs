import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaUniversity } from "react-icons/fa";

const courseData = [
  {
    university: "Amity University Online",
    courses: ["MBA Online", "BCA Online", "M.Com Online"],
  },
  {
    university: "Manipal University Online",
    courses: ["MBA Online", "MCA Online"],
  },
  {
    university: "NMIMS Global Access",
    courses: ["BBA Online", "MBA Online"],
  },
  {
    university: "LPU Online",
    courses: ["B.Sc IT Online", "MBA Online", "BCA Online"],
  },
  {
    university: "DY Patil University Online",
    courses: ["BBA Online", "M.Com Online"],
  },
];

const SearchResults = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const query = queryParams.get("query")?.toLowerCase() || "";

  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    const results = courseData
      .map((univ) => ({
        ...univ,
        matchedCourses: univ.courses.filter((course) => course.toLowerCase().includes(query)),
      }))
      .filter((univ) => univ.matchedCourses.length > 0);

    setFilteredData(results);
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-800 mb-8">
          Search Results for: <span className="text-black">{query}</span>
        </h1>

        {filteredData.length === 0 ? (
          <p className="text-gray-600">No courses found for your search query.</p>
        ) : (
          <div className="grid gap-6">
            {filteredData.map((univ, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow p-6">
                <h2 className="text-xl font-bold text-blue-700 flex items-center gap-2 mb-2">
                  <FaUniversity /> {univ.university}
                </h2>
                <ul className="list-disc pl-6 text-gray-700">
                  {univ.matchedCourses.map((course, i) => (
                    <li key={i}>{course}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
