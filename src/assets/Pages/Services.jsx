import { useEffect } from "react";

import { Helmet } from "react-helmet";
import {
  FaLaptopCode,
  FaChalkboardTeacher,
  FaHome,
} from "react-icons/fa";

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <>
      <Helmet>
        <title>Our Services - UniFost | Personalized Counseling & Demo</title>
        <meta
          name="description"
          content="Explore UniFost's expert counseling services for online degree programs and home demo counseling. Personalized education guidance from India's top ed-tech platform."
        />
        <meta
          name="keywords"
          content="UniFost services, education counseling, online degree, demo counseling, university admission help, home visit counseling"
        />
      </Helmet>

      {/* Banner */}
      <section className="relative h-[50vh] sm:h-[60vh] w-full">
        <img
          src="/service.png"
          alt="Our Services Banner"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-70 flex items-center justify-center">
          <h1 className="text-white text-3xl sm:text-5xl font-bold text-center">
            Our Services
          </h1>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-14 px-4 sm:px-6 md:px-10 bg-white-100">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-800 mb-6">
            🎯 Empowering Your Academic Journey
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto mb-12 text-base sm:text-lg">
            At UniFost, we believe in personalized support to help you make the best
            academic choices. Discover how we guide you step-by-step.
          </p>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Online Degree Program Counseling */}
            <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition text-center">
              <FaLaptopCode className="text-6xl text-blue-700 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-blue-800 mb-2">
                Online Degree Program Counseling
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Get tailored advice for selecting top online programs based on your career
                goals and interests. We help match your profile to the right university.
              </p>
            </div>

            {/* Home Demo Counseling */}
            <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition text-center">
              <FaHome className="text-6xl text-green-600 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-green-700 mb-2">
                Home Demo Counseling
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Book a free home counseling session. Our experts visit you, discuss options,
                answer questions, and help you understand your academic possibilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-14 px-4 sm:px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-800 mb-10">
            🚀 Why Choose UniFost?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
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
                className="bg-blue-50 p-6 rounded-xl text-center shadow hover:shadow-md transition"
              >
                <FaChalkboardTeacher className="text-4xl text-blue-600 mx-auto mb-3" />
                <h4 className="text-md font-semibold text-gray-800 leading-snug">
                  {item}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
