import React, { useEffect } from "react";
import { Helmet } from "react-helmet";

const baUniversities = [
  { name: "Amity University Online", courses: ["BA"] },
  { name: "NMIMS Global Access", courses: ["BA in Liberal Studies"] },
  { name: "Jain University", courses: ["BA"] },
  { name: "Sharda University", courses: ["BA"] },
  { name: "LPU Online", courses: ["BA"] },
  { name: "DY Patil University Online", courses: ["BA"] },
];

const BAOnline = () => {
  // 👇 Add this to ensure scroll-to-top behavior
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen px-4 py-12">
      <Helmet>
        <title>Online BA Degree | Top UGC Approved Universities</title>
        <meta
          name="description"
          content="Pursue a UGC-approved Online BA degree from top Indian universities like Amity, NMIMS, Jain, Sharda, and more. Explore flexible and affordable Bachelor of Arts programs online."
        />
        <meta
          name="keywords"
          content="Online BA, BA online course India, UGC approved BA, Bachelor of Arts distance education, BA Liberal Studies"
        />
        <link rel="canonical" href="https://www.unifost.com/ba-online" />
      </Helmet>

      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-800">
          🎓 BA Online Degrees
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Explore UGC-approved BA programs from top universities with flexible online learning. Specializations include Liberal Studies, Psychology, History, and more.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {baUniversities.map((uni, index) => (
          <div
            key={index}
            className="bg-gray-50 border border-gray-200 p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold text-blue-700 mb-2">
              {uni.name}
            </h2>
            <ul className="text-gray-600 list-disc list-inside">
              {uni.courses.map((course, idx) => (
                <li key={idx}>{course}</li>
              ))}
            </ul>
            <a
              href={`/enquiry?university=${encodeURIComponent(uni.name)}&course=BA`}
              className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium"
            >
              Apply Now
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BAOnline;
