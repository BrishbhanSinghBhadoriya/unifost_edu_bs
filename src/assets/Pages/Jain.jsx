import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';

const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "Jain University";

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

const Jain = () => {
  const university = "Jain University";
  const courses = [
    { course: "BBA", duration: "3 Years", fee: "₹1,50,000" },
    { course: "B.Com", duration: "3 Years", fee: "₹90,000" },
    { course: "BCA", duration: "3 Years", fee: "₹1,65,000" },
    { course: "B.Com(International Finance)", duration: "3 Years", fee: "₹1,20,000" },
    { course: "MBA", duration: "2 Years", fee: "₹1,96,000" },
    { course: "MCA", duration: "2 Years", fee: "₹1,60,000" },
    { course: "M.Com", duration: "2 Years", fee: "₹1,10,000" },
    { course: "MA", duration: "2 Years", fee: "₹90,000" },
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
              Bring a Bright Future with Jain University Online
            </h1><br />
            <p className="text-gray-700 text-lg">
              Jain University Online is a part of NAAC A++ grade accreditation offering UGC-Entitled online degree programs intending to empower learners by providing the latest knowledge to help students effectively.<br /><br />
              30 years of excellence in education field, Jain University is one of the top universities in India with a strong focus on quality education and building a great future ahead for students and working professionals.
            </p>
          </div>
          <div className="md:w-1/2">
            <img src="/jain.png" alt="Jain University" className="w-full rounded-xl shadow-lg" />
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-16 bg-white-100 px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-12 font-[Poppins]">📚 Courses Offered</h2>

          {/* UG Courses */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6 font-[Poppins]">Undergraduate Programs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {["Bachelor of Business Administration (BBA)", "Bachelor of Commerce (B.Com)", "Bachelor of Computer Applications (BCA)", "Bachelor of Arts (BA)"].map((course, index) => (
              <div key={index} className="flex items-start gap-4 bg-white border-l-4 border-blue-600 shadow-sm hover:shadow-md transition-all rounded-lg p-4">
                <FaGraduationCap className="text-blue-700 text-xl mt-1" />
                <div className="flex flex-col">
                  <p className="text-sm sm:text-base font-medium text-gray-800">{course}</p>
                  <EnquireButton course={course} />
                </div>
              </div>
            ))}
          </div>

          {/* PG Courses */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6 font-[Poppins]">Postgraduate Programs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {["Master of Business Administration (MBA)", "Master of Computer Applications (MCA)", "Master of Commerce (M.Com)", "Master of Arts (MA)"].map((course, index) => (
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
          <h2 className="text-4xl font-bold text-blue-800 mb-10 text-center font-[Poppins]">Why Choose Jain University Online?</h2>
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
      <section className="py-16 bg-white px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-10 font-[Poppins]">Admission Procedure</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              "Fill the application form online.",
              "Upload academic certificates and personal documents.",
              "Complete payment to confirm admission.",
              "Access learning portal and start your journey!",
            ].map((step, index) => (
              <div key={index} className="bg-blue-50 p-8 rounded-xl shadow hover:shadow-lg transition text-center">
                <FaFileAlt className="text-blue-700 text-4xl mx-auto mb-4" />
                <p className="text-lg font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Table */}
      <section className="py-16 bg-white-100 px-4 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-10 font-[Poppins]">📜 Programs, Fees & Enquiry</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-center bg-white rounded-lg shadow">
              <thead className="bg-blue-800 text-white">
                <tr>
                  <th className="py-3 px-6">Program</th>
                  <th className="py-3 px-6">Duration</th>
                  <th className="py-3 px-6">Total Fee</th>
                  <th className="py-3 px-6">Action</th>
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

export default Jain;
