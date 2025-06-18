import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';

// Reusable EnquireButton with course + university
const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "Jain University";

  const handleClick = () => {
    navigate(`/enquiry?university=${encodeURIComponent(university)}&course=${encodeURIComponent(course)}`);
  };

  return (
    <button
      onClick={handleClick}
      className="px-6 py-2 mt-4 rounded-lg text-white bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 hover:from-blue-700 hover:to-sky-600 transition-all duration-300"
    >
      Enquire Now
    </button>
  );
};

const Jain = () => {
  const navigate = useNavigate();
  const university = "Jain University";

  const courses = [
    { course: "BBA", duration: "3 Years", fee: "₹1,50,000", brochure: "/brochures/jain-bba.pdf" },
    { course: "B.Com", duration: "3 Years", fee: "₹1,20,000", brochure: "/brochures/jain-bcom.pdf" },
    { course: "BCA", duration: "3 Years", fee: "₹1,30,000", brochure: "/brochures/jain-bca.pdf" },
    { course: "BA", duration: "3 Years", fee: "₹1,00,000", brochure: "/brochures/jain-ba.pdf" },
    { course: "MBA", duration: "2 Years", fee: "₹1,90,000", brochure: "/brochures/jain-mba.pdf" },
    { course: "MCA", duration: "2 Years", fee: "₹1,70,000", brochure: "/brochures/jain-mca.pdf" },
    { course: "M.Com", duration: "2 Years", fee: "₹1,50,000", brochure: "/brochures/jain-mcom.pdf" },
    { course: "MA", duration: "2 Years", fee: "₹1,30,000", brochure: "/brochures/jain-ma.pdf" },
  ];

  return (
    <>
      {/* Banner */}
      <section className="relative w-full h-[70vh]">
        <img
          src="/jain.png"
          alt="Jain University"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold text-center">
            Welcome to Jain University Online
          </h1>
        </div>
      </section>

      {/* Courses Offered */}
      <section className="py-16 bg-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-12">
            📚 Courses Offered
          </h2>

          {/* Undergraduate */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Undergraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              "Bachelor of Business Administration (BBA)",
              "Bachelor of Commerce (B.Com)",
              "Bachelor of Computer Applications (BCA)",
              "Bachelor of Arts (BA)",
            ].map((course, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col justify-center items-center"
              >
                <FaGraduationCap className="text-blue-800 text-4xl mb-4" />
                <p className="text-center text-gray-700 font-semibold mb-4">{course}</p>
                <EnquireButton course={course} />
              </div>
            ))}
          </div>

          {/* Postgraduate */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Postgraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "Master of Business Administration (MBA)",
              "Master of Computer Applications (MCA)",
              "Master of Commerce (M.Com)",
              "Master of Arts (MA)",
            ].map((course, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col justify-center items-center"
              >
                <FaGraduationCap className="text-blue-800 text-4xl mb-4" />
                <p className="text-center text-gray-700 font-semibold mb-4">{course}</p>
                <EnquireButton course={course} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 mb-10 text-center">
            Why Choose Jain University Online?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            {[
              "NAAC A++ Grade Accredited University.",
              "Recognized among top universities in India for innovation and entrepreneurship.",
              "Flexible and globally recognized degree programs.",
              "Experienced industry professionals as faculty members.",
              "Live lectures, recorded sessions, and personalized mentorship.",
              "Top-notch virtual learning platform with excellent career support.",
              "Wide range of industry-oriented specializations.",
              "Global exposure opportunities through tie-ups with international universities.",
            ].map((reason, index) => (
              <div key={index} className="flex items-start gap-4">
                <FaCheckCircle className="text-green-500 text-xl mt-1" />
                <p>{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Procedure */}
      <section className="py-16 bg-white px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-10">Admission Procedure</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              "Fill the application form online.",
              "Upload academic certificates and personal documents.",
              "Complete payment to confirm admission.",
              "Access learning portal and start your journey!",
            ].map((step, index) => (
              <div
                key={index}
                className="bg-blue-50 p-8 rounded-xl shadow hover:shadow-lg transition text-center"
              >
                <FaFileAlt className="text-blue-700 text-4xl mx-auto mb-4" />
                <p className="text-lg font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Table */}
      <section className="py-16 bg-gray-100 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-10">
            📜 Programs, Fees & Brochures
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-center bg-white rounded-lg shadow">
              <thead className="bg-blue-800 text-white">
                <tr>
                  <th className="py-3 px-6">Program</th>
                  <th className="py-3 px-6">Duration</th>
                  <th className="py-3 px-6">Total Fee (Approx)</th>
                  <th className="py-3 px-6">Brochure</th>
                  <th className="py-3 px-6">Enquiry</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {courses.map((item, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-100 transition">
                    <td className="py-4 px-6 font-semibold">{item.course}</td>
                    <td className="py-4 px-6">{item.duration}</td>
                    <td className="py-4 px-6">{item.fee}</td>
                    <td className="py-4 px-6">
                      <a
                        href={item.brochure}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        Download
                      </a>
                    </td>
                    <td className="py-4 px-6">
                      <EnquireButton course={item.course} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

export default Jain;
