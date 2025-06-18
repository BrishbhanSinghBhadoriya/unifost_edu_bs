import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';

// Reusable Enquire Button
const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "Manipal University";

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

const Manipal = () => {
  const navigate = useNavigate();
  const university = "Manipal University";

  const courses = [
    { course: "BBA", duration: "3 Years", fee: "₹1,26,000" },
    { course: "B.Com", duration: "3 Years", fee: "₹90,000" },
    { course: "BCA", duration: "3 Years", fee: "₹1,20,000" },
    { course: "MBA", duration: "2 Years", fee: "₹1,50,000" },
    { course: "MCA", duration: "2 Years", fee: "₹1,40,000" },
    { course: "M.Com", duration: "2 Years", fee: "₹80,000" },
  ];

  return (
    <>
      {/* Banner Section */}
      <section className="relative w-full h-[70vh]">
        <img
          src="/manipal.png"
          alt="Manipal University"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold text-center">
            Welcome to Manipal University Online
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
            {["Bachelor of Business Administration (BBA)", "Bachelor of Commerce (B.Com)", "Bachelor of Computer Applications (BCA)"].map((course, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col items-center">
                <FaGraduationCap className="text-blue-800 text-4xl mb-4" />
                <p className="text-center text-gray-700 font-semibold mb-4">{course}</p>
                <EnquireButton course={course} />
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Postgraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["Master of Business Administration (MBA)", "Master of Computer Applications (MCA)", "Master of Commerce (M.Com)"].map((course, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col items-center">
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
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-10">
            Why Choose Manipal University Online?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            {[
              "Ranked among the top private universities in India.",
              "Globally recognized online degrees with top-class accreditations.",
              "Flexible learning with personalized mentorship.",
              "Access to digital library resources and online study materials.",
              "Internship and placement assistance from a dedicated team.",
              "Strong alumni network spread across 50+ countries.",
              "International collaborations with top universities globally.",
              "Live online classes, recorded sessions, and interactive learning platform.",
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
              "Fill the Online Application Form.",
              "Upload necessary documents & certificates.",
              "Pay the admission fee online securely.",
              "Start learning through the online LMS portal.",
            ].map((step, index) => (
              <div key={index} className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition text-center">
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

export default Manipal;
