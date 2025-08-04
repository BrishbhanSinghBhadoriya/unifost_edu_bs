import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

// Add all available courses here. To add more, just extend this array.
const allCourses = [
  // MBA Courses
  { title: "MBA Online", university: "Amity", link: "/amity" },
  { title: "MBA Online", university: "Manipal", link: "/manipal" },
  { title: "MBA Online", university: "NMIMS", link: "/nmims" },
  { title: "MBA Online", university: "LPU", link: "/lpu" },
  { title: "MBA Online", university: "Jain", link: "/jain" },
  // BBA Courses
  { title: "BBA Online", university: "Amity", link: "/amity" },
  { title: "BBA Online", university: "LPU", link: "/lpu" },
  { title: "BBA Online", university: "NMIMS", link: "/nmims" },
  { title: "BBA Online", university: "Jain", link: "/jain" },
  { title: "BBA Online", university: "UPES", link: "/upes" },
  // MCA Courses
  { title: "MCA Online", university: "NMIMS", link: "/nmims" },
  { title: "MCA Online", university: "Amity", link: "/amity" },
  { title: "MCA Online", university: "LPU", link: "/lpu" },
  { title: "MCA Online", university: "Jain", link: "/jain" },
  // M.Com Courses
  { title: "M.Com Online", university: "Jain", link: "/jain" },
  { title: "M.Com Online", university: "Amity", link: "/amity" },
  { title: "M.Com Online", university: "LPU", link: "/lpu" },
  // B.Sc IT Courses
  { title: "B.Sc IT Online", university: "UPES", link: "/upes" },
  { title: "B.Sc IT Online", university: "Amity", link: "/amity" },
  { title: "B.Sc IT Online", university: "LPU", link: "/lpu" },
  { title: "B.Sc IT Online", university: "Jain", link: "/jain" },
];

const CourseResults = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("query")?.toLowerCase() || "";
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    if (!query) {
      setFiltered(allCourses); // Show all courses if no query
    } else {
      const result = allCourses.filter(c =>
        c.title.toLowerCase().includes(query)
      );
      setFiltered(result);
    }
  }, [query]);

  return (
    <div className="max-w-6xl mx-auto py-16 px-4">
      <h1 className="text-3xl font-bold text-blue-800 mb-8">Results for: {query}</h1>

      {filtered.length === 0 ? (
        <p className="text-gray-600">No matching courses found.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              className="block p-6 rounded-xl border border-gray-200 hover:shadow-lg transition bg-white"
            >
              <h2 className="text-xl font-semibold text-blue-700">{item.title}</h2>
              <div className="flex items-center mt-2">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mr-4 border">
                  <span className="text-lg font-bold text-blue-900">{item.university[0]}</span>
                </div>
                <div>
                  <p className="text-gray-800 font-medium">{item.university} University</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseResults;
