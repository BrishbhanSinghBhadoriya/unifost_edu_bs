import React from "react";
import { Helmet } from "react-helmet";
import { FaUniversity } from "react-icons/fa";
import { Link } from "react-router-dom";

const mcomUniversities = [
  { name: "Amity University", programs: ["M.Com"] },
  { name: "Manipal University", programs: ["M.Com"] },
  { name: "Jain University", programs: ["M.Com"] },
  { name: "Sharda University", programs: ["M.Com"] },
  { name: "Lovely Professional University (LPU)", programs: ["M.Com"] },
  { name: "UPES", programs: ["M.Com"] },
];

const McomOnline = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 via-white to-blue-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>M.Com Online – Top Universities Offering Online M.Com in India</title>
        <meta
          name="description"
          content="Explore top universities offering UGC-approved online M.Com programs in India. Compare fees, specializations, and apply directly to universities like Amity, Manipal, Jain, LPU, and more."
        />
        <meta
          name="keywords"
          content="MCom Online, Online M.Com in India, Amity M.Com, Manipal M.Com, Jain M.Com, LPU M.Com, Sharda M.Com, UPES M.Com"
        />
        <link rel="canonical" href="https://www.unifost.com/mcom-online" />
      </Helmet>

      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 to-purple-500 mb-6">
          📚 Online M.Com Programs in India
        </h1>
        <p className="text-gray-700 text-lg mb-12 max-w-3xl mx-auto">
          Discover UGC-approved universities offering flexible and career-oriented online M.Com degrees.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mcomUniversities.map((uni, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-1 border-t-4 border-indigo-400 p-6 text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <FaUniversity className="text-purple-600 text-xl" />
                <h3 className="text-xl font-bold text-indigo-800">
                  {uni.name}
                </h3>
              </div>
              <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                {uni.programs.map((prog, i) => (
                  <li key={i}>🎓 {prog}</li>
                ))}
              </ul>
              <div className="mt-5 text-right">
                <Link
                  to={`/enquiry?university=${encodeURIComponent(uni.name)}&course=M.Com`}
                  className="inline-block bg-gradient-to-r from-indigo-600 to-purple-500 text-white px-5 py-2 rounded-full text-sm font-medium hover:from-indigo-700 hover:to-purple-600 transition"
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-700 text-lg font-medium">
            Need help choosing the right university?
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

export default McomOnline;