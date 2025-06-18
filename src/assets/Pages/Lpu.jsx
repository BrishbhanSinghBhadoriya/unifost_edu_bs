import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';

// Reusable Enquire Button for LPU
const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "Lovely Professional University";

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

const Lpu = () => {
  const navigate = useNavigate();
  const university = "Lovely Professional University";

  const programs = [
    { course: "BA", duration: "3 Years", fee: "₹1,00,000" },
    { course: "BBA", duration: "3 Years", fee: "₹1,20,000" },
    { course: "BCA", duration: "3 Years", fee: "₹1,30,000" },
    { course: "MBA", duration: "2 Years", fee: "₹1,60,000" },
    { course: "MCA", duration: "2 Years", fee: "₹1,50,000" },
    { course: "M.Com", duration: "2 Years", fee: "₹1,20,000" },
    { course: "MA", duration: "2 Years", fee: "₹1,00,000" },
    { course: "M.Sc", duration: "2 Years", fee: "₹1,40,000" },
  ];

  return (
    <>
      {/* Banner Section */}
      <section className="relative w-full h-[70vh]">
        <img
          src="https://images.unsplash.com/photo-1607281456053-82b1cae0f63e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
          alt="LPU University Online"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold text-center">
            Welcome to Lovely Professional University Online
          </h1>
        </div>
      </section>

      {/* Courses Offered */}
      <section className="py-16 bg-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-12">
            📚 Courses Offered
          </h2>

          {/* UG Programs */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Undergraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {["Bachelor of Arts (BA)", "Bachelor of Business Administration (BBA)", "Bachelor of Computer Applications (BCA)", "Diploma in Computer Applications (DCA)", "Diploma in Business Administration (DBA)"].map((course, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col justify-center items-center">
                <FaGraduationCap className="text-blue-800 text-4xl mb-4" />
                <p className="text-center text-gray-700 font-semibold mb-4">{course}</p>
                <EnquireButton course={course} />
              </div>
            ))}
          </div>

          {/* PG Programs */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Postgraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["Master of Business Administration (MBA)", "Master of Computer Applications (MCA)", "Master of Commerce (M.Com)", "Master of Arts (MA)", "Master of Science (M.Sc)"].map((course, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col justify-center items-center">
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
            Why Choose LPU Online?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            {[
              "UGC Entitled and NAAC Accredited A++ University.",
              "Global standards of online learning.",
              "Interactive digital learning content and live sessions.",
              "Placement and internship assistance provided.",
              "Top-tier faculty with industry experience.",
              "LMS (Learning Management System) accessible anytime.",
              "Affordable education with EMI options.",
              "Access to e-books, study material and recorded lectures.",
            ].map((reason, index) => (
              <div key={index} className="flex items-start gap-4">
                <FaCheckCircle className="text-green-500 text-xl mt-1" />
                <p>{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Steps */}
      <section className="py-16 bg-white px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-10">
            Admission Procedure
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              "Fill Online Application Form",
              "Upload Academic Documents",
              "Pay the Admission Fee Securely",
              "Start Accessing LMS & Begin Classes",
            ].map((step, index) => (
              <div key={index} className="bg-blue-50 p-8 rounded-xl shadow hover:shadow-lg transition text-center">
                <FaFileAlt className="text-blue-700 text-4xl mx-auto mb-4" />
                <p className="text-lg font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Table Section */}
      <section className="py-16 bg-gray-100 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-10">
            📜 Programs, Fees & Enquiry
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
                {programs.map((item, idx) => (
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

export default Lpu;
