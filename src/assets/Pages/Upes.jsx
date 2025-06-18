import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';

const Upes = () => {
  const navigate = useNavigate();

  const handleEnquire = (courseName) => {
    navigate(`/enquiry?university=UPES&course=${encodeURIComponent(courseName)}`);
  };

  return (
    <>
      {/* Banner */}
      <section className="relative w-full h-[70vh]">
        <img
          src="/upes.png"
          alt="UPES University"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold text-center">
            Welcome to UPES University Online
          </h1>
        </div>
      </section>

      {/* Courses Offered */}
      <section className="py-16 bg-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-12">📚 Courses Offered</h2>

          {/* Undergraduate Programs */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Undergraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {["Bachelor of Business Administration (BBA)", "Bachelor of Commerce (B.Com)", "Bachelor of Computer Applications (BCA)"].map((course, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col justify-center items-center gap-4">
                <FaGraduationCap className="text-blue-800 text-4xl" />
                <p className="text-center text-gray-700 font-semibold">{course}</p>
                <button
                  onClick={() => handleEnquire(course)}
                  className="bg-gradient-to-r from-blue-600 to-sky-400 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-sky-500 transition text-sm"
                >
                  Enquire
                </button>
              </div>
            ))}
          </div>

          {/* Postgraduate Programs */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Postgraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["Master of Business Administration (MBA)", "Master of Computer Applications (MCA)", "Master of Commerce (M.Com)"].map((course, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col justify-center items-center gap-4">
                <FaGraduationCap className="text-blue-800 text-4xl" />
                <p className="text-center text-gray-700 font-semibold">{course}</p>
                <button
                  onClick={() => handleEnquire(course)}
                  className="bg-gradient-to-r from-blue-600 to-sky-400 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-sky-500 transition text-sm"
                >
                  Enquire
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose UPES */}
      <section className="py-16 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 mb-10 text-center">
            Why Choose UPES University Online?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            {[
              "Ranked among the top private universities in India for energy and law programs.",
              "Specialized programs in oil & gas, energy, transportation, and logistics.",
              "Flexible learning approach with live and recorded sessions.",
              "Globally accredited online degrees.",
              "Placement and career support from industry leaders.",
              "Digital library access and virtual labs.",
              "Personalized career counseling for every student.",
              "Focus on innovation, sustainability, and future-ready skills.",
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
          <div className="grid md:grid-cols-3 gap-10">
            {[
              "Apply online through the UPES Online Portal.",
              "Upload educational documents & certificates.",
              "Complete payment of admission & tuition fees.",
              "Receive login credentials and start your course!",
            ].map((step, index) => (
              <div key={index} className="bg-blue-50 p-8 rounded-xl shadow hover:shadow-lg transition text-center">
                <FaFileAlt className="text-blue-700 text-4xl mx-auto mb-4" />
                <p className="text-lg font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs, Fees & Brochures */}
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
                {[
                  { course: "BBA", duration: "3 Years", fee: "₹1,50,000" },
                  { course: "B.Com", duration: "3 Years", fee: "₹1,10,000" },
                  { course: "BCA", duration: "3 Years", fee: "₹1,40,000" },
                  { course: "MBA", duration: "2 Years", fee: "₹1,60,000" },
                  { course: "MCA", duration: "2 Years", fee: "₹1,45,000" },
                  { course: "M.Com", duration: "2 Years", fee: "₹1,20,000" },
                ].map((item, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-100 transition">
                    <td className="py-4 px-6 font-semibold">{item.course}</td>
                    <td className="py-4 px-6">{item.duration}</td>
                    <td className="py-4 px-6">{item.fee}</td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() => handleEnquire(item.course)}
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

export default Upes;
