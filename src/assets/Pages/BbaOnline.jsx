import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import { FaUniversity } from "react-icons/fa";
import { Link } from "react-router-dom";

const bbaUniversities = [
  { name: "Amity University", programs: ["BBA", "BBA+MBA","BBA(DATA ANALYTICS)",] },
  { name: "Manipal University", programs: ["BBA","BBA+MBA"] },
  { name: "NMIMS", programs: ["BBA"] },
  { name: "Jain University", programs: ["BBA"] },
  { name: "Sharda University", programs: ["BBA"] },
  { name: "LPU", programs: ["BBA", "DBA"] },
  { name: "DY Patil University", programs: ["BBA"] },
  { name: "UPES", programs: ["BBA"] },
  { name: "VGU", programs: ["BBA"] },
];

const BbaOnline = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-gradient-to-b from-blue-50 via-white to-indigo-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>Best Online BBA Programs in India | Top UGC-Approved Universities – UniFost</title>
        <meta
          name="description"
          content="Compare and apply to the best UGC-approved online BBA and integrated BBA+MBA programs in India from Amity, Manipal, NMIMS, Jain, LPU, and more. Enquire today!"
        />
        <link rel="canonical" href="https://www.unifost.com/bba-online" />
      </Helmet>

      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-green-500 mb-6">
          📈 Top Online BBA Programs in India
        </h1>
        <p className="text-gray-700 text-lg mb-12 max-w-3xl mx-auto">
          Build a strong foundation in business and management with flexible, affordable, and recognized online BBA degrees from India's top universities.
        </p>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {bbaUniversities.map((uni, index) => (
            <article
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-1 border-t-4 border-blue-400 p-6 text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <FaUniversity className="text-green-600 text-xl" />
                <h2 className="text-xl font-bold text-blue-800">
                  {uni.name}
                </h2>
              </div>
              <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                {uni.programs.map((program, idx) => (
                  <li key={idx}>🎓 {program}</li>
                ))}
              </ul>
              <div className="mt-5 text-right">
                <Link
                  to={`/enquiry?university=${encodeURIComponent(uni.name)}&course=BBA`}
                  className="inline-block bg-gradient-to-r from-blue-600 to-green-500 text-white px-5 py-2 rounded-full text-sm font-medium hover:from-blue-700 hover:to-green-600 transition"
                  aria-label={`Enquire about ${uni.name} BBA program`}
                >
                  Enquire Now
                </Link>
              </div>
            </article>
          ))}
        </section>

        <div className="mt-16 text-center">
          <p className="text-gray-700 text-lg font-medium">
            Not sure which BBA program suits your goals?
          </p>
          <Link
            to="/bookdemo"
            className="mt-4 inline-block bg-gradient-to-r from-pink-500 to-yellow-400 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:from-pink-600 hover:to-yellow-500 transition"
          >
            🚀 Book Free Counseling
          </Link>
        </div>
      </div>
    </main>
  );
};

export default BbaOnline;