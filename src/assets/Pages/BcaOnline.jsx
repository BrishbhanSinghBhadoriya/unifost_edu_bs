import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import { FaUniversity } from "react-icons/fa";
import { Link } from "react-router-dom";

const bcaUniversities = [
  { name: "Amity University", programs: ["BCA", "BCA + MCA"] },
  { name: "Manipal University", programs: ["BCA"] },
  { name: "Jain University", programs: ["BCA"] },
  { name: "Sharda University", programs: ["BCA"] },
  { name: "LPU", programs: ["BCA", "DCA"] },
  { name: "DY Patil University", programs: ["BCA"] },
  { name: "UPES", programs: ["BCA"] },
  { name: "VGU", programs: ["BCA"] },
];

const BcaOnline = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-gradient-to-b from-green-50 via-white to-green-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>Online BCA Programs in India – Top Universities | UniFost</title>
        <meta
          name="description"
          content="Explore UGC-approved online BCA and integrated BCA + MCA programs offered by top Indian universities like Amity, Manipal, Jain, and more. Enquire now!"
        />
        <meta
          name="keywords"
          content="BCA Online, Online BCA India, BCA + MCA, Amity BCA, Manipal BCA, Jain University BCA, LPU DCA"
        />
        <link rel="canonical" href="https://www.unifost.com/bca-online" />
      </Helmet>

      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-teal-500 mb-6">
          💻 Online BCA Programs in India
        </h1>
        <p className="text-gray-700 text-lg mb-12 max-w-3xl mx-auto">
          Discover UGC-approved online BCA and integrated tech programs from top universities — flexible, affordable, and industry-relevant.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {bcaUniversities.map((uni, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-1 border-t-4 border-green-400 p-6 text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <FaUniversity className="text-green-600 text-xl" />
                <h3 className="text-xl font-bold text-green-800">
                  {uni.name}
                </h3>
              </div>
              <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                {uni.programs.map((program, idx) => (
                  <li key={idx}>🎓 {program}</li>
                ))}
              </ul>
              <div className="mt-5 text-right">
                <Link
                  to={`/enquiry?university=${encodeURIComponent(uni.name)}&course=BCA`}
                  className="inline-block bg-gradient-to-r from-green-600 to-teal-500 text-white px-5 py-2 rounded-full text-sm font-medium hover:from-green-700 hover:to-teal-600 transition"
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-700 text-lg font-medium">
            Need help deciding which university is right for you?
          </p>
          <Link
            to="/bookdemo"
            className="mt-4 inline-block bg-gradient-to-r from-pink-500 to-yellow-400 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:from-pink-600 hover:to-yellow-500 transition"
          >
            🌟 Book Free Counseling
          </Link>
        </div>
      </div>
    </main>
  );
};

export default BcaOnline;
