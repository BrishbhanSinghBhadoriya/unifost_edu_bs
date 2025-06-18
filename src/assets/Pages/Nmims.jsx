import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';

// Reusable Enquire Button
const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "NMIMS";

  const handleClick = () => {
    navigate(`/enquiry?university=${encodeURIComponent(university)}&course=${encodeURIComponent(course)}`);
  };

  return (
    <button
      onClick={handleClick}
      className="bg-gradient-to-r from-blue-600 to-sky-400 text-white px-4 py-2 rounded-full hover:from-blue-700 hover:to-sky-500 transition text-sm"
    >
      Enquire Now
    </button>
  );
};

const Nmims = () => {
  const courses = [
    { course: "BBA", duration: "3 Years", fee: "₹1,50,000" },
    { course: "B.Com", duration: "3 Years", fee: "₹1,20,000" },
    { course: "BA (Liberal Arts)", duration: "3 Years", fee: "₹1,30,000" },
    { course: "MBA (All Specializations)", duration: "2 Years", fee: "₹1,44,000" },
    { course: "M.Sc. Applied Finance", duration: "2 Years", fee: "₹1,20,000" },
  ];

  return (
    <>
      {/* Banner */}
      <section className="relative w-full h-[70vh]">
        <img src="/nmims.png" alt="NMIMS University" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold text-center">
            Welcome to NMIMS Global Online
          </h1>
        </div>
      </section>

      {/* Courses Offered */}
      <section className="py-16 bg-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-12">📚 Courses Offered</h2>

          {/* UG Programs */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Undergraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              "Bachelor of Business Administration (BBA)",
              "Bachelor of Commerce (B.Com)",
              "Bachelor of Arts (BA) in Liberal Studies",
            ].map((course, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col items-center">
                <FaGraduationCap className="text-blue-800 text-4xl mb-4" />
                <p className="text-center text-gray-700 font-semibold mb-4">{course}</p>
                <EnquireButton course={course} />
              </div>
            ))}
          </div>

          {/* PG Programs */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Postgraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "MBA in Business Management",
              "MBA in Marketing",
              "MBA in Finance",
              "MBA in HRM",
              "MBA in Operations",
              "M.Sc. in Applied Finance",
            ].map((course, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col items-center">
                <FaGraduationCap className="text-blue-800 text-4xl mb-4" />
                <p className="text-center text-gray-700 font-semibold mb-4">{course}</p>
                <EnquireButton course={course} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose NMIMS */}
      <section className="py-16 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-10">
            Why Choose NMIMS Global?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            {[
              "UGC-Entitled top-ranked university.",
              "Over 1.25 lakh enrolled students globally.",
              "AICTE approved MBA programs.",
              "Interactive learning through online platforms.",
              "Live and recorded lectures with expert faculty.",
              "Placement assistance and career support.",
              "Recognized by top recruiters across industries.",
              "Alumni network spread across 600+ locations.",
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
          <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-8">
            {[
              "Submit the application form online.",
              "Upload academic and ID documents.",
              "Pay program fees via secure portal.",
              "Start learning via LMS immediately.",
            ].map((step, index) => (
              <div key={index} className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition text-center">
                <FaFileAlt className="text-blue-700 text-4xl mx-auto mb-4" />
                <p className="text-lg font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Table */}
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
                  <th className="py-3 px-6">Enquire</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {courses.map((item, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-100 transition">
                    <td className="py-4 px-6 font-semibold">{item.course}</td>
                    <td className="py-4 px-6">{item.duration}</td>
                    <td className="py-4 px-6">{item.fee}</td>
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

export default Nmims;
