import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';

// Reusable EnquireButton with course + university
const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "Amity University";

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

const Amity = () => {
  const navigate = useNavigate();
  const university = "Amity University";

  return (
    <>
      {/* Banner */}
      <section className="relative w-full h-[70vh]">
        <img src="/amity.png" alt="Amity University" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold text-center">
            Welcome to Amity University Online
          </h1>
        </div>
      </section>

      {/* Courses Offered Section */}
      <section className="py-16 bg-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-12">
            📚 Courses Offered
          </h2>

          {/* Undergraduate Programs */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Undergraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              "Bachelor of Business Administration (BBA)",
              "Bachelor of Computer Applications (BCA)",
              "Bachelor of Arts (BA)",
              "BBA + MBA (Integrated)",
              "BCA + MCA (Integrated)",
              "B.Com + MBA (Integrated)",
            ].map((course, index) => (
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

          {/* Postgraduate Programs */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Postgraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "Master of Business Administration (MBA)",
              "Master of Computer Applications (MCA)",
              "Master of Arts (Various Disciplines)",
              "Master of Commerce (M.Com)",
            ].map((course, index) => (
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

      {/* Why Choose Amity */}
      <section className="py-16 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 mb-10 text-center">
            Why Choose Amity University Online?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            {[
              "Top International Faculty – Global learning exposure.",
              "AI-Professor AMI powered by Chat-GPT 4 for 24/7 doubt solving.",
              "Diverse Learning Mediums – Video lectures, audiobooks, e-books, and more.",
              "Industry-Aligned Curriculum with HCL Tech and TCS ion.",
              "Live Faculty Sessions & 1:1 Industry Mentorship.",
              "Career Services & Placement Assistance – 500+ Hiring Partners.",
              "Remote Proctored Exams & Live Campus Orientation.",
              "Dedicated Academic Advisor to support academic growth.",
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
          <h2 className="text-4xl font-bold text-blue-800 mb-10">
            Admission Procedure
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              "Submit Application Online.",
              "Upload Required Documents (Certificates, ID Proof).",
              "Pay the Application & Course Fee.",
              "Get Verified and Start Your Journey with Amity Online!",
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

      {/* Courses and Fee Structure with Brochure */}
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
                  <th className="py-3 px-6">EMI (24 Months)</th>
                  <th className="py-3 px-6">Total Fee</th>
                  <th className="py-3 px-6">Brochure</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {[
                  { course: "BBA", duration: "24 Months", emi: "₹6,875", fee: "₹1,65,000", brochure: "/brochures/amity-bba.pdf" },
                  { course: "MBA", duration: "24 Months", emi: "₹8,292", fee: "₹1,99,000", brochure: "/brochures/amity-mba.pdf" },
                  { course: "BCA", duration: "24 Months", emi: "₹6,250", fee: "₹1,50,000", brochure: "/brochures/amity-bca.pdf" },
                  { course: "MCA", duration: "24 Months", emi: "₹7,083", fee: "₹1,70,000", brochure: "/brochures/amity-mca.pdf" },
                  { course: "BBA + MBA", duration: "4.5 Years", emi: "₹14,408", fee: "₹3,45,800", brochure: "/brochures/amity-bba-mba.pdf" },
                  { course: "BCA + MCA", duration: "4.5 Years", emi: "₹12,666", fee: "₹3,04,000", brochure: "/brochures/amity-bca-mca.pdf" },
                  { course: "B.Com + MBA", duration: "4.5 Years", emi: "₹11,795", fee: "₹2,83,100", brochure: "/brochures/amity-bcom-mba.pdf" },
                ].map((item, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-100 transition">
                    <td className="py-4 px-6 font-semibold">{item.course}</td>
                    <td className="py-4 px-6">{item.duration}</td>
                    <td className="py-4 px-6">{item.emi}</td>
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

export default Amity;
