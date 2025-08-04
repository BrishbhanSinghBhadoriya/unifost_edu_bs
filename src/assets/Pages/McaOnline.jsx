import { useEffect } from "react";
import { Helmet } from "react-helmet";
import { FaUniversity } from "react-icons/fa";
import { Link } from "react-router-dom";

const mcaUniversities = [
  { name: "Amity University", programs: ["MCA"] },
  { name: "Manipal University", programs: ["MCA"] },
  { name: "Jain University", programs: ["MCA"] },
  { name: "Sharda University", programs: ["MCA"] },
  { name: "LPU", programs: ["MCA"] },
  { name: "DY Patil University", programs: ["MCA"] },
  { name: "UPES", programs: ["MCA"] },
  { name: "VGU", programs: ["MCA"] },
];

const McaOnline = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-gradient-to-b from-indigo-50 via-white to-indigo-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>Top Online MCA Programs in India | Accredited Universities – UniFost</title>
        <meta
          name="description"
          content="Explore UGC-approved online MCA programs from leading Indian universities including Amity, Manipal, LPU, and more. Learn more and enquire today!"
        />
        <meta
          name="keywords"
          content="Online MCA, MCA Universities, Distance MCA, Online MCA Programs, MCA India"
        />
        <link rel="canonical" href="https://www.unifost.com/mca-online" />
      </Helmet>

      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 to-teal-500 mb-6">
          🖥️ Explore Top Online MCA Universities
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto text-lg">
          Advance your tech career with flexible, affordable, and UGC-recognized online MCA degrees from top universities.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mcaUniversities.map((uni, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-1 border-t-4 border-indigo-400 p-6 relative"
            >
              <div className="flex items-center gap-3 mb-4">
                <FaUniversity className="text-teal-600 text-xl" />
                <h3 className="text-xl font-bold text-indigo-800">
                  {uni.name}
                </h3>
              </div>
              <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                {uni.programs.map((program, idx) => (
                  <li key={idx}>{program}</li>
                ))}
              </ul>
              <div className="mt-5 text-right">
                <Link
                  to={`/enquiry?university=${encodeURIComponent(uni.name)}&course=MCA`}
                  className="inline-block bg-gradient-to-r from-indigo-600 to-teal-500 text-white px-5 py-2 rounded-full text-sm font-medium hover:from-indigo-700 hover:to-teal-600 transition"
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-700 text-lg font-medium">
            Still confused about the right university for you?
          </p>
          <Link
            to="/bookdemo"
            className="mt-4 inline-block bg-gradient-to-r from-pink-500 to-yellow-400 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:from-pink-600 hover:to-yellow-500 transition"
          >
            🎯 Book Free Counseling
          </Link>
        </div>
      </div>
    </main>
  );
};

export default McaOnline;
