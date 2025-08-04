import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';

const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "DY Patil University";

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

const Dypatil = () => {
  const navigate = useNavigate();
  const university = "DY Patil University";

  const courses = [
    { course: "BBA", duration: "3 Years", fee: "₹1,20,000" },
    { course: "BCA", duration: "3 Years", fee: "₹1,30,000" },
    { course: "BA", duration: "3 Years", fee: "₹1,10,000" },
    { course: "MBA", duration: "2 Years", fee: "₹1,40,000" },
    { course: "MCA", duration: "2 Years", fee: "₹1,30,000" },
    { course: "MA", duration: "2 Years", fee: "₹1,00,000" },
  ];

  return (
    <>
      <Helmet>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-white-100 py-16 px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4 leading-snug font-[Poppins]">
              Future with Dr. DY Patil Univeristy Online
            </h1>
            <p className="text-gray-700 text-lg">
              Now there is a chance to complete your degree and persue  your drem career with India's one of the best university in Collab with Harvard university.<br />
              Dr. DY Patil University is a NAAC A+ accredited institution offers a wide range of online programs.<br />
              It has a strong focus on quality education and building a great and strong future for students as well as working professionals.<br />
              It provides a great experts faculty and a good support system to help students with every problem.

            </p>
          </div>
          <motion.img
            src="/dypatil.png"
            alt="DY Patil University"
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
            {["BBA", "BCA", "BA"].map((course, index) => (
              <div key={index} className="flex items-start gap-4 bg-white border-l-4 border-blue-600 shadow-sm hover:shadow-md transition-all rounded-lg p-4">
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
            {["MBA", "MCA", "MA"].map((course, index) => (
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
          <h2 className="text-4xl font-bold text-blue-900 text-center mb-10 font-[Poppins]">Why Choose DY Patil Online?</h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            {[
              "UGC-Approved and NAAC Accredited University.",
              "Strong legacy of excellence in education.",
              "Global recognition of degrees.",
              "State-of-the-art digital learning platform.",
              "Experienced faculty and industry mentors.",
              "24/7 access to study materials and LMS.",
              "Placement and career assistance support.",
              "Affordable and flexible fee structures.",
            ].map((point, i) => (
              <div key={i} className="flex items-start gap-4">
                <FaCheckCircle className="text-green-500 text-xl mt-1" />
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Steps */}
      <section className="py-16 bg-white px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-900 mb-10 font-[Poppins]">Admission Procedure</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              "Apply online by filling out the application form.",
              "Upload required academic documents.",
              "Pay the program fee securely.",
              "Receive confirmation and start learning!",
            ].map((step, idx) => (
              <div key={idx} className="bg-blue-50 p-8 rounded-xl shadow hover:shadow-lg transition text-center">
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
          <h2 className="text-4xl font-bold text-blue-900 text-center mb-10 font-[Poppins]">📜 Programs, Fee Structure & Enquiries</h2>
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

export default Dypatil;
