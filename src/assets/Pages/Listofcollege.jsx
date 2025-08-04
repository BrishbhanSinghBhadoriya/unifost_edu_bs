import React from 'react';
import { Link } from "react-router-dom";

import { FaMapMarkerAlt, FaStar, FaUniversity, FaBalanceScale, FaFileDownload } from 'react-icons/fa';

const colleges = [
  {
    name: "Amity University Online",
    logo: "/amitylogo.jpg",
    nirf: 35,
    naac: "A+",
    rating: 4.7,
    location: "Noida, Uttar Pradesh",
    page: "/Amity",
  },
  {
    name: "Manipal University Online",
    logo: "/manipallogo.jpg",
    nirf: 22,
    naac: "A++",
    rating: 4.8,
    location: "Jaipur, Rajasthan",
    page: "/Manipal",
  },
  {
    name: "NMIMS Global Access",
    logo: "/nmimslogo.jpg",
    nirf: 25,
    naac: "A+",
    rating: 4.6,
    location: "Mumbai, Maharashtra",
    page: "/Nmims",
  },
  {
    name: "Jain University Online",
    logo: "/jainlogo.png",
    nirf: 68,
    naac: "A++",
    rating: 4.5,
    location: "Bangalore, Karnataka",
   page: "/Jain",
  },
  {
    name: "Sharda University",
    logo: "/shardalogo.png",
    nirf: 87,
    naac: "A+",
    rating: 4.4,
    location: "Greater Noida, Uttar Pradesh",
    page: "/Sharda",
  },
  {
    name: "LPU Online",
    logo: "/lpulogo.png",
    nirf: 50,
    naac: "A++",
    rating: 4.6,
    location: "Phagwara, Punjab",
    page: "/Lpu",
  },
  {
    name: "DY Patil University Online",
    logo: "/dypatillogo.png",
    nirf: 81,
    naac: "A",
    rating: 4.3,
    location: "Pune, Maharashtra",
    page: "/Dypatil",
  },
  {
    name: "UPES Dehradun",
    logo: "/upeslogo.png",
    nirf: 52,
    naac: "A",
    rating: 4.5,
    location: "Dehradun, Uttarakhand",
    page: "/Upes",
  },
  {
    name: "VGU Jaipur",
    logo: "/vgulogo.png",
    nirf: 101,
    naac: "A",
    rating: 4.2,
    location: "Jaipur, Rajasthan",
    page: "/Vgu",
  },
];

const ListofCollege = () => {
  return (
    <div className="bg-gray-100 min-h-screen pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-900 mb-12">
          🎓 Explore Top Online Universities
        </h1>

        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {colleges.map((college, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1 p-8 flex flex-col justify-between"
            >
              {/* Logo and Name */}
              <div className="flex flex-col items-center mb-6">
                <img src={college.logo} alt={college.name} className="w-24 h-24 object-contain mb-4" />
                <h2 className="text-xl font-bold text-blue-800 text-center">{college.name}</h2>
              </div>

              {/* College Info */}
              <div className="space-y-2 text-gray-600 text-sm text-center">
                <p><strong>NIRF Ranking:</strong> {college.nirf}</p>
                <p><strong>NAAC Grade:</strong> {college.naac}</p>
                <p className="flex justify-center items-center gap-1">
                  <strong>Rating:</strong> 
                  {Array.from({ length: Math.floor(college.rating) }).map((_, idx) => (
                    <FaStar key={idx} className="text-yellow-400" />
                  ))}
                </p>
                <p className="flex justify-center items-center gap-2">
                  <FaMapMarkerAlt className="text-blue-500" /> {college.location}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-6">
                <Link
  to={college.page}
  className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-center text-sm font-semibold transition"
>
  <FaFileDownload className="inline-block mr-2" />
  More..
</Link>

  <Link
  to="/enquiry"
  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-center text-sm font-semibold transition"
>
  <FaBalanceScale className="inline-block mr-2" />
  Enquire
</Link>


              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListofCollege;
