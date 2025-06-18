import React from "react";
import {  FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-blue-900 via-blue-950 to-blue-900 text-gray-300 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* About Us */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">UniFost</h3>
          <p className="text-gray-400 mb-6 leading-relaxed">
            UniFost is a premier EdTech platform helping students choose the right path through online education, expert counseling, and demo sessions.
          </p>
          
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-3">
            {["Home", "About Us", "Services", "Contact Us", "Privacy Policy"].map((link, idx) => (
              <li key={idx}>
                <a href="#" className="text-sky-400 hover:text-white transition">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular Courses */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Popular Courses</h3>
          <ul className="space-y-3">
            {["MBA", "BBA", "BCA", "MCA", "BA"].map((course, idx) => (
              <li key={idx}>
                <a href="#" className="text-sky-400 hover:text-white transition">{course}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact Info</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
           <li className="flex items-center gap-2">
  <FaEnvelope className="text-sky-400" />
  <a
    href="mailto:uni.fostedu@gmail.com"
    className="hover:text-white transition"
  >
    uni.fostedu@gmail.com
  </a>
</li>

            <li className="flex items-center gap-2">
              <FaPhoneAlt className="text-sky-400" /> +91 93547 35410
            </li>
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-sky-400" /> Noida, Uttar Pradesh, India
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Text */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} UniFost. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
