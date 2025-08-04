import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';

const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "Lovely Professional University";

  const handleClick = () => {
    navigate(`/enquiry?university=${encodeURIComponent(university)}&course=${encodeURIComponent(course)}`);
  };

  return (
    <button
      onClick={handleClick}
      className="px-6 py-2 mt-2 sm:mt-0 rounded-lg text-white bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 hover:from-blue-700 hover:to-sky-600 transition-all duration-300 text-sm font-[Inter]"
    >
      Enquire Now
    </button>
  );
};

const Lpu = () => {
  const programs = [
    { course: "BA", duration: "3 Years", fee: "₹72,000" },
    { course: "BBA", duration: "3 Years", fee: "₹1,32,000" },
    { course: "BCA", duration: "3 Years", fee: "₹1,32,000" },
    { course: "MBA", duration: "2 Years", fee: "₹1,50,000" },
    { course: "MCA", duration: "2 Years", fee: "₹1,50,000" },
    { course: "M.Com", duration: "2 Years", fee: "₹74,240" },
    { course: "MA", duration: "2 Years", fee: "₹72,000" },
    { course: "M.Sc", duration: "2 Years", fee: "₹72,000" },
  ];

  return (
    <>
      <Helmet>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />
      </Helmet>

      {/* Intro Section */}
      <section className="py-16 bg-white px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4 font-[Poppins]">
              See your future with Lovely Professional University
            </h1>
            <p className="text-gray-700 text-lg">
              Lovely Professional University is a one of the best universities in India for online education. <br />
              It is duly recognised by UGC and NAAC A+ grade to offer UGC to offer online mode.<br />
              LPU is ranked 9th amongst Top Universities of India (both Private and Government) as per Times Higher Education World University rankings 2025. <br />
              All courses offered by LPU are duly approved by AICTE(All India Council for Technical Education).
            </p>
          </div>
          <div className="md:w-1/2">
            <img
              src="/lpu.png"
              alt="Lovely Professional University"
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Courses Offered */}
      <section className="py-16 bg-white-100 px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-12 font-[Poppins]">📚 Courses Offered</h2>

          {/* UG */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6 font-[Poppins]">Undergraduate Programs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {["Bachelor of Arts (BA)", "Bachelor of Business Administration (BBA)", "Bachelor of Computer Applications (BCA)", "Diploma in Computer Applications (DCA)", "Diploma in Business Administration (DBA)"].map((course, index) => (
              <div key={index} className="flex items-start gap-4 bg-white border-l-4 border-blue-600 shadow-sm hover:shadow-md transition-all rounded-lg p-4">
                <FaGraduationCap className="text-blue-700 text-xl mt-1" />
                <div className="flex flex-col">
                  <p className="text-sm sm:text-base font-medium text-gray-800">{course}</p>
                  <EnquireButton course={course} />
                </div>
              </div>
            ))}
          </div>

          {/* PG */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6 font-[Poppins]">Postgraduate Programs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {["Master of Business Administration (MBA)", "Master of Computer Applications (MCA)", "Master of Commerce (M.Com)", "Master of Arts (MA)", "Master of Science (M.Sc)"].map((course, index) => (
              <div key={index} className="flex items-start gap-4 bg-white border-l-4 border-blue-600 shadow-sm hover:shadow-md transition-all rounded-lg p-4">
                <FaGraduationCap className="text-blue-700 text-xl mt-1" />
                <div className="flex flex-col">
                  <p className="text-sm sm:text-base font-medium text-gray-800">{course}</p>
                  <EnquireButton course={course} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 bg-white-50 px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 mb-10 text-center font-[Poppins]">Why Choose LPU Online?</h2>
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
      <section className="py-16 bg-white px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-10 font-[Poppins]">Admission Procedure</h2>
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

      {/* Fees Table */}
      <section className="py-16 bg-white-100 px-4 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-10 font-[Poppins]">📜 Programs, Fees & Enquiry</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-center bg-white rounded-lg shadow">
              <thead className="bg-blue-800 text-white">
                <tr>
                  <th className="py-3 px-6">Program</th>
                  <th className="py-3 px-6">Duration</th>
                  <th className="py-3 px-6">Total Fee (Approx)</th>
                  <th className="py-3 px-6">Action</th>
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
