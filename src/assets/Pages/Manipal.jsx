import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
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
      className="px-6 py-2 mt-2 sm:mt-0 rounded-lg text-white bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 hover:from-blue-700 hover:to-sky-600 transition-all duration-300 text-sm font-[Inter]"
    >
      Enquire Now
    </button>
  );
};

const Manipal = () => {
  const courses = [
    { course: "BBA", duration: "3 Years", fee: "₹1,35,000" },
    { course: "B.Com", duration: "3 Years", fee: "₹90,000" },
    { course: "BCA", duration: "3 Years", fee: "₹1,35,000" },
    { course: "MBA", duration: "2 Years", fee: "₹1,75,000" },
    { course: "MCA", duration: "2 Years", fee: "₹1,58,000" },
    { course: "M.Com", duration: "2 Years", fee: "₹1,75,000" },
  ];

  return (
    <>
      <Helmet>
        <title>Manipal University Online - Courses, Fees & Admissions</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />
      </Helmet>

      {/* Intro Section */}
      <section className="py-16 bg-white px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4 font-[Poppins]">
              Say Hii to your future with Manipal University Online
            </h1><br />
            <p className="text-gray-700 text-lg">
              Manipal University Online is here to transform your career with gobally recognized online degrees at you doorstep with top-class accreditations which provide quality education and flexible learning all along with personalized mentorship. <br />
              It is one of the top private universities in India, offering a wide range of undergraduate and postgraduate programs in differnt fields like business administration and computer application. <br />
              Manipal University is known for its strong academic curriculum, expert faculty, and a vibrant online learning community.
            </p>
          </div>
          <div className="md:w-1/2">
            <img
              src="/manipal.png"
              alt="Manipal University"
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Courses Offered */}
      <section className="py-16 bg-white-100 px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-12 font-[Poppins]">
            📚 Courses Offered
          </h2>

          {/* UG */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6 font-[Poppins]">
            Undergraduate Programs
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {["Bachelor of Business Administration (BBA)", "Bachelor of Commerce (B.Com)", "Bachelor of Computer Applications (BCA)"].map((course, index) => (
              <div key={index} className="flex items-start gap-4 bg-white border-l-4 border-blue-600 shadow hover:shadow-md transition-all rounded-lg p-4">
                <FaGraduationCap className="text-blue-700 text-xl mt-1" />
                <div>
                  <p className="font-medium text-gray-800">{course}</p>
                  <EnquireButton course={course} />
                </div>
              </div>
            ))}
          </div>

          {/* PG */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6 font-[Poppins]">
            Postgraduate Programs
          </h3>
          <div className="grid white-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {["Master of Business Administration (MBA)", "Master of Computer Applications (MCA)", "Master of Commerce (M.Com)"].map((course, index) => (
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

      {/* Why Choose Section */}
      <section className="py-16 bg-white-50 px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-10 font-[Poppins]">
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
      <section className="py-16 bg-white px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-10 font-[Poppins]">
            Admission Procedure
          </h2>
          <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">
            {[
              "Fill the Online Application Form.",
              "Upload necessary documents & certificates.",
              "Pay the admission fee online securely.",
              "Start learning through the online LMS portal.",
            ].map((step, index) => (
              <div key={index} className="bg-white-50 p-6 rounded-xl shadow hover:shadow-lg transition text-center">
                <FaFileAlt className="text-blue-700 text-4xl mx-auto mb-4" />
                <p className="text-lg font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Fee Table */}
      <section className="py-16 bg-white-100 px-4 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-10 font-[Poppins]">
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
