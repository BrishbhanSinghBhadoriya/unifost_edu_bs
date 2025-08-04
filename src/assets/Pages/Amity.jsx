import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';
import { useEffect } from 'react';

const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "Amity University";

  const handleClick = () => {
    navigate(`/enquiry?university=${encodeURIComponent(university)}&course=${encodeURIComponent(course)}`);
  };

  return (
    <button
      onClick={handleClick}
      className="px-6 py-2 mt-2 sm:mt-0 rounded-lg text-white bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 hover:from-blue-700 hover:to-sky-600 transition-all duration-300 font-[Inter] text-sm"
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
      <Helmet>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />
      </Helmet>

      <section className="bg-white-100 py-16 px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4 leading-snug font-[Poppins]">
             Build a great career with Amity University Online
            </h1>
            <p className="text-gray-700 text-lg">
              Amity University online offers student a globally recognised degree programs as well as certification courses to enhance and boost up the career for future aspect.<br />
              It is India's first university recognised by UGC for providing online degree programs by expert facility.<br />
              It is mainly designed for working profressionals and students who want to persue a good degree but dur to some factors they couldn't complete the degree, Amity University has provided a great opportunity for them to complete their dream life and achieve whatever they want.
            </p>
          </div>
          <motion.img
            src="/amitypic.png"
            alt="Amity University"
            className="rounded-xl shadow-lg w-full h-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true }}
          />
        </div>
      </section>

     {/* Courses Section */}
<section className="py-16 bg-white px-6 font-[Inter]">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-4xl font-bold text-blue-900 text-center mb-12 font-[Poppins]">📚 Courses Offered</h2>

    {/* Undergraduate */}
    <h3 className="text-2xl font-semibold text-blue-700 mb-6 font-[Poppins]">Undergraduate Programs</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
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
          className="flex items-start gap-4 bg-white border-l-4 border-blue-600 shadow-sm hover:shadow-md transition-all rounded-lg p-4"
        >
          <FaGraduationCap className="text-blue-700 text-xl mt-1" />
          <div className="flex flex-col">
            <p className="text-sm sm:text-base font-medium text-gray-800">{course}</p>
            <EnquireButton course={course} />
          </div>
        </div>
      ))}
    </div>

    {/* Postgraduate */}
    <h3 className="text-2xl font-semibold text-blue-700 mb-6 font-[Poppins]">Postgraduate Programs</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {[
        "Master of Business Administration (MBA)",
        "Master of Computer Applications (MCA)",
        "Master of Arts (Various Disciplines)",
        "Master of Commerce (M.Com)",
      ].map((course, index) => (
        <div
          key={index}
          className="flex items-start gap-4 bg-white border-l-4 border-blue-600 shadow-sm hover:shadow-md transition-all rounded-lg p-4"
        >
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

      <section className="py-16 bg-white-50 px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-900 mb-10 text-center font-[Poppins]">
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

      <section className="py-16 bg-white px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-900 mb-10 font-[Poppins]">Admission Procedure</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              "Submit Application Online.",
              "Upload Required Documents (Certificates, ID Proof).",
              "Pay the Application & Course Fee.",
              "Get Verified and Start Your Journey with Amity Online!",
            ].map((step, index) => (
              <div key={index} className="bg-blue-50 p-8 rounded-xl shadow hover:shadow-lg transition text-center">
                <FaFileAlt className="text-blue-700 text-4xl mx-auto mb-4" />
                <p className="text-lg font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white-100 px-4 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-900 text-center mb-10 font-[Poppins]">📜 Programs, Fee Structure & Enquiry</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-center bg-white rounded-lg shadow">
              <thead className="bg-blue-800 text-white">
                <tr>
                  <th className="py-3 px-6">Program</th>
                  <th className="py-3 px-6">Duration</th>
                  <th className="py-3 px-6">EMI (24 Months)</th>
                  <th className="py-3 px-6">Total Fee</th>
                  <th className="py-3 px-6">Action</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {[
                  { course: "BBA", duration: "24 Months", emi: "₹6,875", fee: "₹1,65,000" },
                  { course: "MBA", duration: "24 Months", emi: "₹8,292", fee: "₹1,99,000" },
                  { course: "BCA", duration: "24 Months", emi: "₹6,250", fee: "₹1,50,000" },
                  { course: "MCA", duration: "24 Months", emi: "₹7,083", fee: "₹1,70,000" },
                  { course: "BBA + MBA", duration: "4.5 Years", emi: "₹14,408", fee: "₹3,45,800" },
                  { course: "BCA + MCA", duration: "4.5 Years", emi: "₹12,666", fee: "₹3,04,000" },
                  { course: "B.Com + MBA", duration: "4.5 Years", emi: "₹11,795", fee: "₹2,83,100" },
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
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm font-[Inter]"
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
