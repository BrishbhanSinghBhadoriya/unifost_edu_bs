import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';

// Reusable Enquire Button
const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "Sharda";

  const handleClick = () => {
    navigate(`/enquiry?university=${encodeURIComponent(university)}&course=${encodeURIComponent(course)}`);
  };

  return (
    <button
      onClick={handleClick}
      className="bg-gradient-to-r from-blue-600 to-sky-400 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-sky-500 transition text-sm"
    >
      Enquire
    </button>
  );
};

const Sharda = () => {
  const courses = [
    { course: "BBA", duration: "3 Years", fee: "₹1,20,000" },
    { course: "BCA", duration: "3 Years", fee: "₹1,10,000" },
    { course: "BA", duration: "3 Years", fee: "₹90,000" },
    { course: "MBA", duration: "2 Years", fee: "₹1,90,000" },
    { course: "MCA", duration: "2 Years", fee: "₹1,70,000" },
    { course: "M.Com", duration: "2 Years", fee: "₹1,50,000" },
    { course: "MA", duration: "2 Years", fee: "₹1,30,000" },
  ];

  return (
    <>
      {/* Banner */}
      <section className="relative w-full h-[70vh]">
        <img src="/sharda.png" alt="Sharda University" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold text-center">
            Welcome to Sharda University Online
          </h1>
        </div>
      </section>

      {/* Courses Offered */}
      <section className="py-16 bg-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-12">📚 Courses Offered</h2>

          {/* Undergraduate */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Undergraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              "Bachelor of Business Administration (BBA)",
              "Bachelor of Computer Applications (BCA)",
              "Bachelor of Arts (BA)",
            ].map((course, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg flex flex-col items-center gap-4">
                <FaGraduationCap className="text-blue-800 text-4xl" />
                <p className="text-center text-gray-700 font-semibold">{course}</p>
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
            ].map((course, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg flex flex-col items-center gap-4">
                <FaGraduationCap className="text-blue-800 text-4xl" />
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
            Why Choose Sharda University Online?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            {[
              "NAAC A+ Accredited University.",
              "Global recognition with presence in over 85 countries.",
              "Dedicated placement assistance and industry tie-ups.",
              "Flexible and innovative online learning environment.",
              "Highly experienced faculty from top global universities.",
              "Wide range of programs across various disciplines.",
              "Live lectures, recorded sessions, and e-learning support.",
              "On-demand video counseling and expert mentoring.",
            ].map((point, i) => (
              <div key={i} className="flex items-start gap-4">
                <FaCheckCircle className="text-green-500 text-xl mt-1" />
                <p>{point}</p>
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
              "Register online by filling the application form.",
              "Upload required documents for eligibility verification.",
              "Pay the program fee to confirm your admission.",
              "Access online LMS and start learning!",
            ].map((step, i) => (
              <div key={i} className="bg-blue-50 p-8 rounded-xl shadow hover:shadow-lg transition text-center">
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
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-10">📜 Programs, Fees & Brochures</h2>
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
                {courses.map((item, i) => (
                  <tr key={i} className="border-b hover:bg-gray-100 transition">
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

export default Sharda;
