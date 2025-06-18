import React, { useState, useEffect } from 'react';
import { FaUniversity } from 'react-icons/fa';
import { useNavigate, useLocation } from 'react-router-dom';

const CombinedSearch = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [query, setQuery] = useState('');
  
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('query') || '';
    setQuery(q);
  }, [location.search]);

  const courses = [
    { title: "MBA", desc: "Master leadership, management & business skills.", badge: "Trending", color: "bg-red-500" },
    { title: "BBA", desc: "Strong foundation in business and management.", badge: "Popular", color: "bg-yellow-400 text-black" },
    { title: "BA", desc: "Explore humanities, arts and social sciences.", badge: "New", color: "bg-green-500" },
    { title: "BCA", desc: "Learn programming, software and IT fundamentals.", badge: "", color: "" },
    { title: "MCA", desc: "Advanced computing and tech skills for the future.", badge: "Recommended", color: "bg-purple-600" },
    { title: "M.Com", desc: "Master commerce, finance and accounting expertise.", badge: "", color: "" },
  ];

  const universities = [
    { name: "Amity University Online", ranking: 1, fee: "₹1.2 - ₹2.5 Lakh" },
    { name: "Manipal University Online", ranking: 2, fee: "₹1.0 - ₹2.2 Lakh" },
    { name: "NMIMS Global Access", ranking: 3, fee: "₹1.1 - ₹2.4 Lakh" },
    { name: "LPU Online", ranking: 4, fee: "₹90k - ₹1.8 Lakh" },
    { name: "DY Patil University Online", ranking: 5, fee: "₹85k - ₹1.7 Lakh" },
  ];

  const highlightText = (text) => {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.split(regex).map((part, i) => 
      regex.test(part) ? <span key={i} className="bg-yellow-300 text-black font-semibold">{part}</span> : part
    );
  };

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(query.toLowerCase())
  );
  const filteredUniversities = universities.filter(uni =>
    uni.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleCourseClick = (title) => {
    const slug = title.toLowerCase().replace(/\s+/g, '-');
    navigate(`/courses/${slug}`);
  };
  const handleUniversityClick = (name) => {
    const slug = name.toLowerCase().replace(/\s+/g, '-');
    navigate(`/universities/${slug}`);
  };

  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-blue-800 mb-6">🔍 Search Results for "{query}"</h2>

        <div className="w-full max-w-xl mx-auto mb-12">
          <input
            type="text"
            placeholder="Search course or university..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/search?query=${encodeURIComponent(e.target.value)}`); }}
            className="w-full px-6 py-3 text-lg rounded-full border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
          />
        </div>

        {/* Courses */}
        {filteredCourses.length > 0 && (
          <>
            <h3 className="text-2xl font-semibold text-blue-700 mb-4">🎓 Courses</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
              {filteredCourses.map((course, idx) => (
                <div
                  key={idx}
                  onClick={() => handleCourseClick(course.title)}
                  className="relative bg-gray-100 p-6 rounded-2xl shadow hover:shadow-md transition text-center cursor-pointer"
                >
                  {course.badge && (
                    <div className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full text-white ${course.color}`}>
                      {course.badge}
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-blue-700 mb-2">
                    {highlightText(course.title)}
                  </h3>
                  <p className="text-gray-600">{course.desc}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Universities */}
        {filteredUniversities.length > 0 && (
          <>
            <h3 className="text-2xl font-semibold text-blue-700 mb-4">🏫 Universities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {filteredUniversities.map((uni, idx) => (
                <div
                  key={idx}
                  onClick={() => handleUniversityClick(uni.name)}
                  className="bg-gray-100 p-6 rounded-2xl shadow hover:shadow-md transition text-center cursor-pointer"
                >
                  <div className="text-3xl text-blue-700 mb-2"><FaUniversity /></div>
                  <h4 className="text-lg font-semibold text-gray-800">{highlightText(uni.name)}</h4>
                  <p className="text-gray-600">Ranking: {uni.ranking}</p>
                  <p className="text-gray-500">Fee: {uni.fee}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* No Results */}
        {filteredCourses.length === 0 && filteredUniversities.length === 0 && (
          <p className="text-gray-500 mt-12">No results found for "<span className="font-semibold">{query}</span>".</p>
        )}
      </div>
    </section>
  );
};

export default CombinedSearch;
