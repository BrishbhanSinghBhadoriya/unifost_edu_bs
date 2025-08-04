import React, { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link } from "react-router-dom";

const Footer = () => {
  const [showHiringInfo, setShowHiringInfo] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);

  return (
    <footer className="bg-gradient-to-r from-[#001d3a] to-[#003b59] text-gray-300 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

        {/* About Us */}
        <div>
          <h1 className="text-2xl font-bold text-white mb-4">UniFost</h1>
          <p className="text-blue-100 font-medium">
            UniFost is a premier EdTech platform helping students choose the right path through online education, expert counseling, and demo sessions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-3">
            <li><Link to="/" className="text-sky-400 hover:text-white transition">Home</Link></li>
            <li><Link to="/about" className="text-sky-400 hover:text-white transition">About Us</Link></li>
            <li><Link to="/services" className="text-sky-400 hover:text-white transition">Services</Link></li>
            <li><Link to="/contact" className="text-sky-400 hover:text-white transition">Contact Us</Link></li>
            <li><Link to="/privacy-policy" className="text-sky-400 hover:text-white transition">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Popular Courses */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Popular Courses</h3>
          <ul className="space-y-3">
            <li><Link to="/mba-online" className="text-sky-400 hover:text-white transition">MBA</Link></li>
            <li><Link to="/bba-online" className="text-sky-400 hover:text-white transition">BBA</Link></li>
            <li><Link to="/bca-online" className="text-sky-400 hover:text-white transition">BCA</Link></li>
            <li><Link to="/mca-online" className="text-sky-400 hover:text-white transition">MCA</Link></li>
            <li><Link to="/ba-online" className="text-sky-400 hover:text-white transition">BA</Link></li>
          </ul>
        </div>

        {/* Contact Info + Hiring */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact Info</h3>

          <button
            onClick={() => setShowContactInfo(!showContactInfo)}
            className="text-white bg-transparent border border-white px-4 py-2 rounded-full hover:bg-white hover:text-[#003b59] transition mb-4"
          >
            {showContactInfo ? "Hide Contact Info" : "Show Contact Info"}
          </button>

          {showContactInfo && (
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-sky-400" />
                <a href="mailto:uni.fostedu@gmail.com" className="hover:text-white transition">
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
          )}

          <div className="mt-6">
            <button
              onClick={() => setShowHiringInfo(!showHiringInfo)}
              className="text-white font-bold bg-transparent border border-white px-4 py-2 rounded-full hover:bg-white hover:text-[#003b59] transition"
            >
              We Are Hiring
            </button>
          </div>

          {showHiringInfo && (
            <div className="mt-4 bg-white text-gray-800 p-4 rounded-xl shadow text-sm space-y-4">
              <div>
                <p className="font-semibold text-blue-800">Freshers (0–1 year)</p>
                <p>Eligibility — Graduate with strong communication skills</p>
                <p className="flex items-center gap-2 text-blue-600 font-medium">
                  <MdEmail className="text-lg" /> aman@unifostedu.com
                </p>
                <p className="flex items-center gap-2 text-green-600 font-medium">
                  <FaWhatsapp className="text-lg" /> 7303725297
                </p>
              </div>

              <hr className="border-gray-300" />

              <div>
                <p className="font-semibold text-blue-800">Senior Career Counsellor (2+ years)</p>
                <p>Eligibility — Minimum 2 years of experience in the EdTech industry</p>
                <p className="flex items-center gap-2 text-blue-600 font-medium">
                  <MdEmail className="text-lg" /> aman@unifostedu.com
                </p>
                <p className="flex items-center gap-2 text-green-600 font-medium">
                  <FaWhatsapp className="text-lg" /> 7303725297
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} UniFost. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
