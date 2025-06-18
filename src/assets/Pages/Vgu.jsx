import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';

const Vgu = () => {
  const navigate = useNavigate();

  const handleEnquiry = (course) => {
    navigate(`/enquireform?university=VGU&course=${encodeURIComponent(course)}`);
  };

  return (
    <>
      {/* Banner Section */}
      <section className="relative w-full h-[70vh]">
        <img
          src="https://images.unsplash.com/photo-1573164713347-df1e8c1e5f0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
          alt="VGU University"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold text-center">
            Welcome to Vivekananda Global University (VGU) Online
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
            {["Bachelor of Business Administration (BBA)", "Bachelor of Computer Applications (BCA)"].map((course, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col justify-center items-center"
              >
                <FaGraduationCap className="text-blue-800 text-4xl mb-4" />
                <p className="text-center text-gray-700 font-semibold mb-4">{course}</p>
                <button
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm"
                  onClick={() => handleEnquiry(course)}
                >
                  Enquire Now
                </button>
              </div>
            ))}
          </div>

          {/* Postgraduate Programs */}
          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Postgraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "Master of Business Administration (MBA)",
              "Master of Computer Applications (MCA)",
              "Master of Arts (MA)",
              "Master of Science (MSc)",
            ].map((course, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col justify-center items-center"
              >
                <FaGraduationCap className="text-blue-800 text-4xl mb-4" />
                <p className="text-center text-gray-700 font-semibold mb-4">{course}</p>
                <button
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm"
                  onClick={() => handleEnquiry(course)}
                >
                  Enquire Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose VGU */}
      <section className="py-16 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 mb-10 text-center">
            Why Choose VGU Online?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            {[
              "UGC-Approved Online Programs.",
              "NAAC Accredited A+ University.",
              "Strong industry tie-ups and placement support.",
              "Affordable fee structure with EMI options.",
              "Live interactive sessions and recorded lectures.",
              "Learn from highly experienced faculties.",
              "24x7 Access to LMS and student portal.",
              "Career counseling and internship opportunities.",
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
              "Fill the online application form.",
              "Upload required academic documents.",
              "Pay the admission fee securely online.",
              "Confirmation of admission and access to portal.",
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

      {/* Programs and Fee Structure */}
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
                  <th className="py-3 px-6">Actions</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {[
                  { course: "BBA", duration: "3 Years", fee: "₹90,000", brochure: "/brochures/vgu-bba.pdf" },
                  { course: "BCA", duration: "3 Years", fee: "₹95,000", brochure: "/brochures/vgu-bca.pdf" },
                  { course: "MBA", duration: "2 Years", fee: "₹1,20,000", brochure: "/brochures/vgu-mba.pdf" },
                  { course: "MCA", duration: "2 Years", fee: "₹1,10,000", brochure: "/brochures/vgu-mca.pdf" },
                  { course: "MA", duration: "2 Years", fee: "₹85,000", brochure: "/brochures/vgu-ma.pdf" },
                  { course: "MSc", duration: "2 Years", fee: "₹95,000", brochure: "/brochures/vgu-msc.pdf" },
                ].map((item, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-100 transition">
                    <td className="py-4 px-6 font-semibold">{item.course}</td>
                    <td className="py-4 px-6">{item.duration}</td>
                    <td className="py-4 px-6">{item.fee}</td>
                    <td className="py-4 px-6 flex flex-col md:flex-row items-center justify-center gap-2">
                      <button
                        onClick={() => handleEnquiry(item.course)}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
                      >
                        Enquire
                      </button>
                      <a
                        href={item.brochure}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                      >
                        Download Brochure
                      </a>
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

export default Vgu;
