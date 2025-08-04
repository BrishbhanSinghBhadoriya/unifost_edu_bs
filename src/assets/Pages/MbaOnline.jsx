import React, { useEffect } from "react"; // ✅ Added useEffect
import { Helmet } from "react-helmet";
import { FaUniversity } from "react-icons/fa";
import { Link } from "react-router-dom";

const mbaUniversities = [
  { name: "Amity University", programs: ["MBA"] },
  { name: "Manipal University", programs: ["MBA"] },
  {
    name: "NMIMS",
    programs: [
      "MBA in Business Management",
      "MBA in Marketing",
      "MBA in Finance",
      "MBA in HRM",
      "MBA in Operation",
    ],
  },
  { name: "Jain University", programs: ["MBA"] },
  { name: "Sharda University", programs: ["MBA"] },
  { name: "LPU", programs: ["MBA"] },
  { name: "DY Patil University", programs: ["MBA"] },
  { name: "UPES", programs: ["MBA"] },
  { name: "VGU", programs: ["MBA"] },
];

const MbaOnline = () => {
  // 👇 Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-gradient-to-b from-blue-50 via-white to-blue-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>Top Online MBA Universities in India | UniFost</title>
        <meta
          name="description"
          content="Explore the top UGC-approved universities offering Online MBA programs with specializations like Finance, HR, Marketing, and more. Enquire now with UniFost!"
        />
        <meta
          name="keywords"
          content="Online MBA, MBA Universities, MBA Specializations, Distance Learning MBA, Online MBA India"
        />
        <link rel="canonical" href="https://www.unifost.com/mba-online" />
      </Helmet>

      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-teal-500 mb-6">
          🎓 Explore Top Online MBA Universities
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto text-lg">
          India's leading UGC-approved online MBA programs — flexible, recognized, and packed with career-driven specializations.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mbaUniversities.map((uni, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-1 border-t-4 border-blue-400 p-6 relative"
            >
              <div className="flex items-center gap-3 mb-4">
                <FaUniversity className="text-teal-600 text-xl" />
                <h3 className="text-xl font-bold text-blue-800">{uni.name}</h3>
              </div>
              <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                {uni.programs.map((program, idx) => (
                  <li key={idx}>{program}</li>
                ))}
              </ul>
              <div className="mt-5 text-right">
                <Link
                  to={`/enquiry?university=${encodeURIComponent(
                    uni.name
                  )}&course=MBA`}
                  className="inline-block bg-gradient-to-r from-blue-600 to-teal-500 text-white px-5 py-2 rounded-full text-sm font-medium hover:from-blue-700 hover:to-teal-600 transition"
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-700 text-lg font-medium">
            Not sure which university suits you best?
          </p>
          <Link
            to="/bookdemo"
            className="mt-4 inline-block bg-gradient-to-r from-pink-500 to-yellow-400 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:from-pink-600 hover:to-yellow-500 transition"
          >
            🎯 Book Free Counseling
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MbaOnline;
