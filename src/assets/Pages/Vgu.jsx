import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaFileAlt, FaGraduationCap } from 'react-icons/fa';
import { Helmet } from 'react-helmet';

const EnquireButton = ({ course }) => {
  const navigate = useNavigate();
  const university = "VGU";

  const handleClick = () => {
    navigate(`/enquireform?university=${encodeURIComponent(university)}&course=${encodeURIComponent(course)}`);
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

const CourseCard = ({ course }) => (
  <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg flex flex-col items-center gap-4">
    <FaGraduationCap className="text-blue-800 text-4xl" />
    <p className="text-center text-gray-700 font-semibold">{course}</p>
    <EnquireButton course={course} />
  </div>
);

const Vgu = () => {
  const courses = [
    { course: "BBA", duration: "3 Years", fee: "₹90,000" },
    { course: "BCA", duration: "3 Years", fee: "₹95,000" },
    { course: "MBA", duration: "2 Years", fee: "₹1,20,000" },
    { course: "MCA", duration: "2 Years", fee: "₹1,10,000" },
    { course: "MA", duration: "2 Years", fee: "₹85,000" },
    { course: "MSc", duration: "2 Years", fee: "₹95,000" },
  ];

  return (
    <>
      <Helmet>
        <title>VGU University Online Courses | Admission, Fees & Enquiry</title>
        <meta name="description" content="Explore VGU's online programs. Learn about fees, eligibility, and how to apply. Enquire now!" />
      </Helmet>

      {/* Intro Section */}
      <section className="py-16 bg-white px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4 font-[Poppins]">
              Welcome to Vivekananda Global University (VGU) Online
            </h1><br />
            <p className="text-gray-700 text-lg">
              Vivekananda Global Univeristy is one of the renowed institutions in India ofers a wide range of undergraduate and postgraduate programs. It is known for its innovative approach to education, providing a flexible and interactive online learning environment. <br />
              VGU is a UGC-approved and NAAC A+ accredited university, offering flexible Learning options, a vibrant online community, and personalized mentorship to help you achieve your academic and career goals.<br /><br />
              With a focus on quality it is designed to provide students with skills and knowledge required to excel in their respective fields to help working professionals and freshers.
            </p>
          </div>
          <div className="md:w-1/2">
            <img src="/vgu1.png" alt="VGU University" className="w-full rounded-xl shadow-lg" />
          </div>
        </div>
      </section>

      {/* Courses Offered */}
      <section className="py-16 bg-white-100 px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 text-center mb-12 font-[Poppins]">📚 Courses Offered</h2>

          <h3 className="text-2xl font-semibold text-blue-700 mb-6 font-[Poppins]">Undergraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {["Bachelor of Business Administration (BBA)", "Bachelor of Computer Applications (BCA)"].map((course, i) => (
              <CourseCard key={i} course={course} />
            ))}
          </div>

          <h3 className="text-2xl font-semibold text-blue-700 mb-6 font-[Poppins]">Postgraduate Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["Master of Business Administration (MBA)", "Master of Computer Applications (MCA)", "Master of Arts (MA)", "Master of Science (MSc)"].map((course, i) => (
              <CourseCard key={i} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose VGU */}
      <section className="py-16 bg-white-50 px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-800 mb-10 text-center font-[Poppins]">Why Choose VGU Online?</h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            {["UGC-Approved Online Programs.", "NAAC Accredited A+ University.", "Strong industry tie-ups and placement support.", "Affordable fee structure with EMI options.", "Live interactive sessions and recorded lectures.", "Learn from highly experienced faculties.", "24x7 Access to LMS and student portal.", "Career counseling and internship opportunities."].map((point, i) => (
              <div key={i} className="flex items-start gap-4">
                <FaCheckCircle className="text-green-500 text-xl mt-1" />
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Procedure */}
      <section className="py-16 bg-white px-6 font-[Inter]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-10 font-[Poppins]">Admission Procedure</h2>
          <div className="grid md:grid-cols-4 gap-10">
            {["Fill the online application form.", "Upload required academic documents.", "Pay the admission fee securely online.", "Confirmation of admission and access to portal."].map((step, i) => (
              <div key={i} className="bg-blue-50 p-8 rounded-xl shadow hover:shadow-lg transition text-center">
                <FaFileAlt className="text-blue-700 text-4xl mx-auto mb-4" />
                <p className="text-lg font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs, Fees & Enquiry */}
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

export default Vgu; 