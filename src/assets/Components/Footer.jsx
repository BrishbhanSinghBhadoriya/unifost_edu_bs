import React, { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link } from "react-router-dom";
import Select from "react-select";

const Footer = () => {
  const [showHiringInfo, setShowHiringInfo] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);

  const options = [
    { value: "counseling", label: "Career Counseling" },
    { value: "courses", label: "Course Details" },
    { value: "demo", label: "Book a Demo" },
    { value: "other", label: "Other" },
  ];

  const customStyles = {
    control: (base) => ({
      ...base,
      backgroundColor: "rgba(255,255,255,0.05)",
      borderColor: "gray",
      borderRadius: "0.5rem",
      padding: "0.25rem 0.5rem",
      color: "white",
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: "#003b59",
      borderRadius: "0.5rem",
      color: "white",
      overflow: "hidden",
      zIndex: 50,
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? "#005f7f" : "transparent",
      color: "white",
      cursor: "pointer",
      padding: "10px 15px",
    }),
    singleValue: (base) => ({
      ...base,
      color: "white",
    }),
    input: (base) => ({
      ...base,
      color: "white",
    }),
    placeholder: (base) => ({
      ...base,
      color: "white",
    }),
  };

  return (
    <footer className="bg-gradient-to-r from-[#001d3a] to-[#003b59] text-gray-300 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">

        {/* Column 1: UNIFOST Info */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg border border-white/20">
          <h1 className="text-3xl font-bold text-cyan-400 mb-3">UNIFOST</h1>
          <p className="text-gray-200 text-[15px] leading-relaxed">
            UNIFOST is a premier <span className="text-sky-300 font-semibold">EdTech platform</span> helping students
            choose the right path through <span className="text-sky-300 font-semibold">online education</span>,
            expert counseling, and demo sessions.
          </p>

          <div className="flex flex-wrap gap-4 mt-6">
            <button
              onClick={() => setShowContactInfo(!showContactInfo)}
              className="text-white border border-white px-4 py-2 rounded-full hover:bg-white hover:text-[#003b59] transition"
            >
              {showContactInfo ? "Hide Contact Info" : "Show Contact Info"}
            </button>
            <button
              onClick={() => setShowHiringInfo(!showHiringInfo)}
              className="text-white font-bold border border-white px-4 py-2 rounded-full hover:bg-white hover:text-[#003b59] transition"
            >
              We Are Hiring
            </button>
          </div>

          {showContactInfo && (
            <ul className="mt-4 space-y-3 text-gray-200 text-sm">
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-sky-400" />
                <a href="mailto:uni.fostedu@gmail.com" className="hover:text-white transition">
                  info@unifostedu.com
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

          {showHiringInfo && (
            <div className="mt-6 bg-white text-gray-800 p-4 rounded-xl shadow text-sm space-y-4">
              <div>
                <p className="font-semibold text-blue-800">Freshers (0–1 year)</p>
                <p>Eligibility — Graduate with strong communication skills</p>
                <p className="flex items-center gap-2 text-blue-600">
                  <MdEmail className="text-lg" /> info@unifostedu.com
                </p>
                <p className="flex items-center gap-2 text-green-600">
                  <FaWhatsapp className="text-lg" /> 7303725297
                </p>
              </div>
              <hr className="border-gray-300" />
              <div>
                <p className="font-semibold text-blue-800">Senior Career Counsellor (2+ years)</p>
                <p>Eligibility — Minimum 2 years of experience in the EdTech industry</p>
                <p className="flex items-center gap-2 text-blue-600">
                  <MdEmail className="text-lg" /> info@unifostedu.com
                </p>
                <p className="flex items-center gap-2 text-green-600">
                  <FaWhatsapp className="text-lg" /> 7303725297
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Column 2: Contact Form */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg border border-white/20">
          <h3 className="text-center text-cyan-400 uppercase tracking-wide text-sm mb-2">Contact With Us</h3>
          <h2 className="text-center text-2xl font-bold text-white mb-6">
            Don’t Hesitate, Tell Us About Your Requirement
          </h2>
          <form className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full px-4 py-2 rounded-lg bg-transparent border border-gray-400 text-white placeholder-gray-300"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-2 rounded-lg bg-transparent border border-gray-400 text-white placeholder-gray-300"
              />
            </div>
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Phone"
                className="w-full px-4 py-2 rounded-lg bg-transparent border border-gray-400 text-white placeholder-gray-300"
              />
              <div className="w-full">
                <Select
                  options={options}
                  placeholder="Select an Option"
                  styles={customStyles}
                />
              </div>
            </div>
            <textarea
              placeholder="Case Description"
              rows="4"
              className="w-full px-4 py-2 rounded-lg bg-transparent border border-gray-400 text-white placeholder-gray-300"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-white text-[#003b59] font-bold py-3 rounded-full hover:bg-sky-300 transition"
            >
              SUBMIT NOW
            </button>
          </form>
        </div>

        {/* Column 3: Quick Links & Popular Courses */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg border border-white/20">
          <div className="grid grid-cols-2 gap-10 text-sm text-white">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-2 text-sky-400">
                <li><Link to="/" className="hover:text-white transition">Home</Link></li>
                <li><Link to="/about" className="hover:text-white transition">About</Link></li>
                <li><Link to="/services" className="hover:text-white transition">Services</Link></li>
                <li><Link to="/listofcollege" className="hover:text-white transition">Explore Colleges</Link></li>
                <li><Link to="/blog/blog-page" className="hover:text-white transition">Blogs</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Popular Courses</h3>
              <ul className="space-y-2 text-sky-400">
                <li><Link to="/mba-online" className="hover:text-white transition">MBA</Link></li>
                <li><Link to="/bba-online" className="hover:text-white transition">BBA</Link></li>
                <li><Link to="/bca-online" className="hover:text-white transition">BCA</Link></li>
                <li><Link to="/mca-online" className="hover:text-white transition">MCA</Link></li>
                <li><Link to="/ba-online" className="hover:text-white transition">BA</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} UNIFOST. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;