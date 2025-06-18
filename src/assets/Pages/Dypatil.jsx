import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';

// Reusable EnquireButton with course + university
const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "DY Patil University";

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

const Dypatil = () => {
  const navigate = useNavigate();
  const university = "DY Patil University";

  const courses = [
    { course: "BBA", duration: "3 Years", fee: "₹1,20,000", brochure: "/brochures/dypatil-bba.pdf" },
    { course: "BCA", duration: "3 Years", fee: "₹1,30,000", brochure: "/brochures/dypatil-bca.pdf" },
    { course: "BA", duration: "3 Years", fee: "₹1,10,000", brochure: "/brochures/dypatil-ba.pdf" },
    { course: "MBA", duration: "2 Years", fee: "₹1,40,000", brochure: "/brochures/dypatil-mba.pdf" },
    { course: "MCA", duration: "2 Years", fee: "₹1,30,000", brochure: "/brochures/dypatil-mca.pdf" },
    { course: "MA", duration: "2 Years", fee: "₹1,00,000", brochure: "/brochures/dypatil-ma.pdf" },
  ];

  return (
    <>
      {/* Banner Section */}
      <section className="relative w-full h-[70vh]">
        <img
          src="/dypatilb.png"
          alt="DY Patil University"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold text-center">
            Welcome to DY Patil University Online
          </h1>
        </div>
      </section>

      {/* Courses Offered */}
      <section className="py-16 bg-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-12">
            📚 Courses Offered
          </h2>

          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Undergraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {["Bachelor of Business Administration (BBA)", "Bachelor of Computer Applications (BCA)", "Bachelor of Arts (BA)"].map((course, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col justify-center items-center"
              >
                <FaGraduationCap className="text-blue-800 text-4xl mb-4" />
                <p className="text-center text-gray-700 font-semibold">{course}</p>
                <EnquireButton course={course} />
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Postgraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["Master of Business Administration (MBA)", "Master of Computer Applications (MCA)", "Master of Arts (MA)"].map((course, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col justify-center items-center"
              >
                <FaGraduationCap className="text-blue-800 text-4xl mb-4" />
                <p className="text-center text-gray-700 font-semibold">{course}</p>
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
            Why Choose DY Patil University Online?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            {[
              "UGC-Approved and NAAC Accredited University.",
              "Strong legacy of excellence in education.",
              "Global recognition of degrees.",
              "State-of-the-art digital learning platform.",
              "Experienced faculty and industry mentors.",
              "24/7 access to study materials and LMS.",
              "Placement and career assistance support.",
              "Affordable and flexible fee structures.",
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
              "Apply online by filling out the application form.",
              "Upload required academic documents.",
              "Pay the program fee through secure payment gateway.",
              "Receive confirmation and start learning!",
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

      {/* Program Fee Table */}
      <section className="py-16 bg-gray-100 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-10">
            📜 Programs, Fee Structure & Brochures
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-center bg-white rounded-lg shadow">
              <thead className="bg-blue-800 text-white">
                <tr>
                  <th className="py-3 px-6">Program</th>
                  <th className="py-3 px-6">Duration</th>
                  <th className="py-3 px-6">Total Fee (Approx)</th>
                  <th className="py-3 px-6">Brochure</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {courses.map((item, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-100 transition">
                    <td className="py-4 px-6 font-semibold">{item.course}</td>
                    <td className="py-4 px-6">{item.duration}</td>
                    <td className="py-4 px-6">{item.fee}</td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() =>
                          navigate(`/enquiry?university=${encodeURIComponent(university)}&course=${encodeURIComponent(item.course)}`)
                        }
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm"
                      >
                        Enquire
                      </button>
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

export default Dypatil;
