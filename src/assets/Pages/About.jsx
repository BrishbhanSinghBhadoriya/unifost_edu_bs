import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaUserGraduate,
  FaVideo as FaCounsel,
  FaLaptopHouse,
  FaCertificate,
  FaUniversity,
  FaMapMarkedAlt,
  FaBookOpen,
} from 'react-icons/fa';

const founders = [
  {
    name: "Priyansh Mishra",
    position: "Co-Founder & Director",
    description: "Priyansh Mishra, a visionary leader committed to revolutionizing education through innovation and accessibility, has poured his heart, energy, and vision into building UniFost with unwavering passion and dedication. ",
  },
  {
    name: "Aman Pawar",
    position: "Co-Founder & Director",
    description: "Aman Pawar is the driving force behind UniFost—blending vision with action, and passion with purpose. His tireless efforts and hands-on leadership have shaped a platform that puts students first.",
    photo: "/aman.jpg"
  }
];

const About = () => {
  const navigate = useNavigate();

  const goToBookDemo = () => {
    navigate('/bookdemo');
  };

  return (
    <div className="bg-gradient-to-b from-gray-100 via-white to-gray-100 min-h-screen pt-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-blue-900 mb-6">🌟 About UniFost</h1>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            UniFost is a next-generation ed-tech platform helping students discover, evaluate, and choose the best educational opportunities—whether online or offline.
          </p>
        </div>

        {/* What We Do Section */}
        <section className="bg-white rounded-xl shadow-md p-10 mb-20">
          <h2 className="text-3xl font-bold text-blue-800 mb-10 text-center">🎓 What We Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              { icon: <FaCounsel />, title: "1‑on‑1 Video Counseling", desc: "Expert advice through personalized video calls with our career mentors." },
              { icon: <FaLaptopHouse />, title: "Home Demo Sessions", desc: "Get a trial learning experience at your doorstep before enrolling." },
              { icon: <FaCertificate />, title: "Certified Courses", desc: "Industry‑recognized certifications to boost your career path." },
              { icon: <FaBookOpen />, title: "Online Degree Programs", desc: "Study from top universities online with flexibility and accreditation." },
              { icon: <FaUniversity />, title: "Offline University Selection", desc: "Guidance to help you pick the right on‑campus experience." }
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-5">
                <div className="text-4xl text-blue-700">{item.icon}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-blue-50 rounded-xl mb-20 px-6 shadow-md">
          <h2 className="text-3xl font-bold text-blue-800 text-center mb-10">🚀 Why Choose UniFost?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {[
              { icon: <FaUserGraduate className="text-green-500 text-5xl mx-auto" />, title: "Personalized Guidance" },
              { icon: <FaCounsel className="text-purple-500 text-5xl mx-auto" />, title: "Live Support 24/7" },
              { icon: <FaMapMarkedAlt className="text-yellow-500 text-5xl mx-auto" />, title: "Career Focused" }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition">
                {item.icon}
                <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Vision Section */}
        <section className="mb-20 text-center">
          <h2 className="text-3xl font-bold text-blue-800 mb-6">🧭 Our Vision</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            To become India's most trusted ed-tech platform bridging the gap between students and their dream careers through innovation, accessibility, and mentorship.
          </p>
        </section>

        {/* Founders Section */}
        <section className="py-16 bg-white rounded-xl shadow-md px-6 mb-20">
          <h2 className="text-3xl font-bold text-blue-800 text-center mb-10">🧑‍💼 Meet Our Founders</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {founders.map((f, idx) => (
              <div key={idx} className="text-center p-8 hover:shadow-xl transition rounded-xl">
                {f.photo && (
                  <img
                    src={f.photo}
                    alt={f.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-blue-500"
                  />
                )}
                <h3 className="text-xl font-bold text-blue-800">{f.name}</h3>
                <p className="text-gray-600">{f.position}</p>
                <p className="text-gray-500 text-sm mt-2">{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white p-10 rounded-xl text-center shadow-lg">
          <h3 className="text-2xl font-bold mb-4">💬 Ready to Start Your Journey?</h3>
          <p className="mb-6 text-gray-200">
            Let UniFost help you make the right academic and career decisions. Book a free counseling session or explore our demo classes now!
          </p>
          <button
            onClick={goToBookDemo}
            className="bg-green-400 hover:bg-green-500 px-6 py-3 rounded-full font-bold text-black transition"
          >
            📞 Book Free Counseling
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
