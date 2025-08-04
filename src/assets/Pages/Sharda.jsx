import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';
import { Helmet } from 'react-helmet';

// Reusable Enquire Button
const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "Sharda University";

  const handleClick = () => {
    navigate(`/enquiry?university=${encodeURIComponent(university)}&course=${encodeURIComponent(course)}`);
  };

  return (
    <button
      onClick={handleClick}
      className="px-6 py-2 mt-2 rounded-lg text-white bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400 hover:from-blue-700 hover:to-sky-600 transition-all duration-300 text-sm font-[Inter]"
    >
      Enquire Now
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
      <Helmet>
        <title>Sharda University Online Courses | Admission, Fees & Enquiry</title>
        <meta name="description" content="Explore Sharda University's online programs. Learn about fees, eligibility, and how to apply. Enquire now!" />
      </Helmet>

      {/* Intro Section */}
      <section className="py-16 bg-white px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4 font-[Poppins]">
              Hi to Sharda University Online
            </h1>
            <p className="text-gray-700 text-lg">
              Sharda University Online is a Learning Management System (LMS) that offers a wide range of undergraduate and postgraduate programs. With focus on quality education and success of students, Sharda University provides a flexible and innovative online learning environment. <br />
              It has a global presence with students from over 85 countries, and is NAAC A+ accredited. The university offers dedicated placement assistance, industry tie-up and a great online community to help students achieve their academic and career golas at your door-steps.
            </p>
          </div>
          <div className="md:w-1/2">
            <img
              src="/sharda.png"
              alt="Sharda University"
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

          {/* PG */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6 font-[Poppins]">
            Postgraduate Programs
          </h3>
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
      <section className="py-16 bg-white-50 px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 mb-10 text-center font-[Poppins]">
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

      {/* Admission Steps */}
      <section className="py-16 bg-white px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-10 font-[Poppins]">
            Admission Procedure
          </h2>
          <div className="grid md:grid-cols-4 gap-10">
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

      {/* Fee Table */}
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
