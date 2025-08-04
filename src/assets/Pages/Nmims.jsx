// File: src/pages/universities/Nmims.jsx
import  React from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';

const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "NMIMS";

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
      <Helmet>
        <title>NMIMS Online - Courses, Fees & Admissions</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />
      </Helmet>

      <section className="py-16 bg-white px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4 font-[Poppins]">
              Welcome to Narsee Monjee Institute of Management Studies(NMIMS) Online
            </h1> <br />
            <p className="text-gray-700 text-lg">
              NMIMS Global is a premier education institute in India offering a wide range of online programs. With a Legacy of excellence, NMIMS is a recognised name in the field of education with UGC-entitled and NAAC A+ accredited programs. <br />
              It provide flexibe learning options, vibrant online community, and personalized mentorship to help you achieve your academic and career goals.
            </p>
          </div>
          <div className="md:w-1/2">
            <img
              src="/nmims.png"
              alt="NMIMS University"
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white-100 px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-12 font-[Poppins]">📚 Courses Offered</h2>

          <h3 className="text-2xl font-semibold text-blue-700 mb-6 font-[Poppins]">Undergraduate Programs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {["Bachelor of Business Administration (BBA)", "Bachelor of Commerce (B.Com)", "Bachelor of Arts (Liberal Studies)"].map((course, index) => (
              <div key={index} className="flex items-start gap-4 bg-white border-l-4 border-blue-600 shadow hover:shadow-md transition-all rounded-lg p-4">
                <FaGraduationCap className="text-blue-700 text-xl mt-1" />
                <div>
                  <p className="font-medium text-gray-800">{course}</p>
                  <EnquireButton course={course} />
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-semibold text-blue-700 mb-6 font-[Poppins]">Postgraduate Programs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {["MBA in Business Management", "MBA in Marketing", "MBA in Finance", "MBA in HRM", "MBA in Operations", "M.Sc. in Applied Finance"].map((course, index) => (
              <div key={index} className="flex items-start gap-4 bg-white border-l-4 border-blue-600 shadow hover:shadow-md transition-all rounded-lg p-4">
                <FaGraduationCap className="text-blue-700 text-xl mt-1" />
                <div>
                  <p className="font-medium text-gray-800">{course}</p>
                  <EnquireButton course={course} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white-50 px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-10 font-[Poppins]">Why Choose NMIMS Global?</h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            {["UGC-Entitled top-ranked university.", "Over 1.25 lakh enrolled students globally.", "AICTE approved MBA programs.", "Interactive learning through online platforms.", "Live and recorded lectures with expert faculty.", "Placement assistance and career support.", "Recognized by top recruiters across industries.", "Alumni network spread across 600+ locations."].map((reason, index) => (
              <div key={index} className="flex items-start gap-4">
                <FaCheckCircle className="text-green-500 text-xl mt-1" />
                <p>{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-10 font-[Poppins]">Admission Procedure</h2>
          <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-8">
            {["Submit the application form online.", "Upload academic and ID documents.", "Pay program fees via secure portal.", "Start learning via LMS immediately."].map((step, index) => (
              <div key={index} className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition text-center">
                <FaFileAlt className="text-blue-700 text-4xl mx-auto mb-4" />
                <p className="text-lg font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
