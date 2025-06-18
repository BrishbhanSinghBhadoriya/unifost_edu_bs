import React from "react";
import { FaLaptopCode, FaChalkboardTeacher, FaHome } from "react-icons/fa";


const Services = () => {
  return (
    <>
      

      {/* Banner */}
      <section className="relative h-[60vh] w-full">
        <img
          src="/services.png"
          alt="Services Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-60 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold text-center">
            Our Services
          </h1>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-100 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-8">
            🎯 Empowering Your Academic Journey
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto mb-16">
            At Unifost, we believe in providing the right guidance and personalized support
            to help you make the best educational choices. Here’s how we assist you!
          </p>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* Online Degree Program Counseling */}
            <div className="bg-white rounded-2xl p-10 shadow-md hover:shadow-lg transition text-center">
              <div className="flex justify-center mb-6">
                <FaLaptopCode className="text-6xl text-blue-700" />
              </div>
              <h3 className="text-2xl font-semibold text-blue-800 mb-4">
                Online Degree Program Counseling
              </h3>
              <p className="text-gray-600">
                Get expert advice and personalized recommendations for selecting the perfect
                online degree programs across universities. Our counselors help you choose
                based on your career goals, interests, and eligibility — ensuring the right fit
                for your future success.
              </p>
            </div>

            {/* Home Demo Counseling */}
            <div className="bg-white rounded-2xl p-10 shadow-md hover:shadow-lg transition text-center">
              <div className="flex justify-center mb-6">
                <FaHome className="text-6xl text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold text-green-700 mb-4">
                Home Demo Counseling
              </h3>
              <p className="text-gray-600">
                Still confused? Experience a demo session right at your doorstep! Our counselors
                will visit you to explain degree programs, compare universities, answer queries,
                and even demonstrate our digital learning experience — helping you take
                informed decisions comfortably from home.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-10">
            🚀 Why Choose Unifost?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              "Certified Expert Counselors",
              "Completely Free Guidance",
              "Personalized Roadmaps for Career",
              "Online & Offline University Options",
              "Trusted by 1000+ Students",
              "Seamless Admission Support",
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-blue-50 p-6 rounded-2xl text-center shadow hover:shadow-lg transition"
              >
                <FaChalkboardTeacher className="text-5xl text-blue-700 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-gray-800">{item}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      
    </>
  );
};

export default Services;
