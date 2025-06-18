import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaMapMarkerAlt, FaEnvelope,
  FaPhoneAlt, FaComments,
  FaVideo, FaHome, FaChevronDown,
} from 'react-icons/fa';

const Header = () => {
  const navigate = useNavigate();
  const universities = [
    { name: 'Amity University', link: '/amity' },
    { name: 'Manipal University', link: '/manipal' },
    { name: 'UPES University', link: '/upes' },
    { name: 'Jain University', link: '/jain' },
    { name: 'Sharda University', link: '/sharda' },
    { name: 'NMIMS University', link: '/nmims' },
    { name: 'VGU University', link: '/vgu' },
    { name: 'DY Patil University', link: '/dypatil' },
    { name: 'LPU University', link: '/lpu' },
  ];

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-black text-gray-300 text-sm py-2 px-4 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <span><FaMapMarkerAlt className="text-green-400" /> Noida, Uttar Pradesh, India</span>
          <span><FaEnvelope className="text-green-400" /> uni.fostedu@gmail.com</span>
          <span className="text-green-400 hidden lg:inline">Note: We help you to choose the right path for you.</span>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={() => navigate('/login')} className="bg-green-400 text-black px-4 py-2 rounded-full hover:bg-green-500 transition">
            Login
          </button>
          <button onClick={() => navigate('/register')} className="bg-white text-black px-4 py-2 rounded-full hover:bg-gray-200 transition">
            Register
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-blue-800 text-white py-3 px-6 flex flex-wrap items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img src="/unilogo.png" alt="Unifost Logo" className="w-46 h-16 rounded-lg object-contain" />
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-8 font-medium text-lg relative">
          <Link to="/" className="text-green-400">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <div className="relative group">
            <button className="flex items-center gap-1 focus:outline-none">
              Explore <FaChevronDown className="text-sm mt-1" />
            </button>
            <div className="absolute hidden group-hover:block bg-white text-black shadow-md mt-2 rounded-md min-w-[220px] z-50">
              <ul>
                {universities.map((uni, idx) => (
                  <li key={idx} className="px-4 py-2 hover:bg-blue-100">
                    <Link to={uni.link}>{uni.name}</Link>
                  </li>
                ))}
                <li className="border-t my-2"></li>
                <li className="px-4 py-2 hover:bg-blue-100"><button onClick={() => navigate('/listofcollege')}>All Colleges</button></li>
                <li className="px-4 py-2 hover:bg-blue-100"><button onClick={() => navigate('/services')}>Our Services</button></li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Contact & Action Icons */}
        <div className="flex items-center gap-4">
          <a href="tel:+919354735410"><FaPhoneAlt className="text-white text-2xl animate-bounce" /></a>
          <a href="https://wa.me/919354735410" target="_blank" rel="noopener noreferrer">
            <FaComments className="text-white text-2xl animate-pulse" />
          </a>
          <button onClick={() => navigate('/bookdemo')}><FaVideo className="text-white text-2xl animate-pulse" /></button>
          <button onClick={() => navigate('/bookdemo')}><FaHome className="text-white text-2xl animate-bounce" /></button>

          <div className="ml-2 text-sm">
            <p className="text-gray-200">Have any questions?</p>
            <p className="text-green-400 font-bold">Call: +91 93547 35410</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
