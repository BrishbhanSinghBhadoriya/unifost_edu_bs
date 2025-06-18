// Landing.jsx
import React, { useState, useEffect } from "react";
import { FaUniversity } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [selectedColleges, setSelectedColleges] = useState([]);

  const sentences = [
    "Explore UGC‑approved Online Degrees from Top Indian Universities.",
    "Get Personalized Guidance to Choose the Right Course for Your Career.",
    "Connect with Experts for Free Counseling and University Comparisons.",
  ];

  const colleges = [
    { name: "Amity University Online", ranking: 1, rating: 4.8, fee: "₹1.2–₹2.5 Lakh" },
    { name: "Manipal University Online", ranking: 2, rating: 4.7, fee: "₹1.0–₹2.2 Lakh" },
    { name: "NMIMS Global Access", ranking: 3, rating: 4.6, fee: "₹1.1–₹2.4 Lakh" },
    { name: "LPU Online", ranking: 4, rating: 4.5, fee: "₹0.9–₹1.8 Lakh" },
    { name: "DY Patil University Online", ranking: 5, rating: 4.4, fee: "₹0.85–₹1.7 Lakh" },
  ];

  const courses = [
    { title: "MBA Online", desc: "Gain strategic skills from top universities", tag: "Popular" },
    { title: "BCA Online", desc: "Build a career in software development", tag: "Trending" },
    { title: "MCA Online", desc: "Advance in tech with flexible learning", tag: "Top Rated" },
    { title: "BBA Online", desc: "Management fundamentals for the digital age", tag: "Career Starter" },
    { title: "M.Com Online", desc: "Deepen commerce expertise", tag: "Best Value" },
    { title: "B.Sc IT Online", desc: "Practical tech skills, industry-ready", tag: "Tech Focused" },
  ];

  const cities = [
    { city: "Delhi", state: "Delhi NCR" },
    { city: "Mumbai", state: "Maharashtra" },
    { city: "Bangalore", state: "Karnataka" },
    { city: "Hyderabad", state: "Telangana" },
    { city: "Chennai", state: "Tamil Nadu" },
    { city: "Pune", state: "Maharashtra" },
    { city: "Kolkata", state: "West Bengal" },
    { city: "Ahmedabad", state: "Gujarat" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSentenceIndex((prev) => (prev + 1) % sentences.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = () => {
  const query = searchTerm.trim().toLowerCase();

  if (!query) return;

  if (query.includes("amity")) {
    navigate("/amity");
  } else if (query.includes("manipal")) {
    navigate("/manipal");
  } else if (query.includes("upes")) {
    navigate("/upes");
  } else if (query.includes("sharda")) {
    navigate("/sharda");
  } else if (query.includes("lpu")) {
    navigate("/lpu");
  } else if (query.includes("nmims")) {
    navigate("/nmims");
  } else if (query.includes("vgu")) {
    navigate("/vgu");
  } else if (query.includes("dy patil") || query.includes("dypatil") || query.includes("dy-patil")) {
    navigate("/dypatil");
  } else if (query.includes("jain")) {
    navigate("/jain");
  } else {
    navigate(`/search?query=${encodeURIComponent(query)}`);
  }
};


  const handleCheckbox = (name) => {
    setSelectedColleges((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const handleCompare = () => {
    if (selectedColleges.length >= 2) {
      navigate(`/compare?universities=${encodeURIComponent(selectedColleges.join(","))}`);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[70vh] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center animate-zoomSlow" style={{ backgroundImage: "url('/banner3.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-transparent" />
        <div className="relative z-10 flex flex-col items-center justify-center text-white h-full px-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold mb-6 drop-shadow-md transition-opacity">
            {sentences[currentSentenceIndex]}
          </h1>
          <div className="w-full max-w-xl flex items-center bg-white/90 rounded-full px-4 py-2 mb-6">
            <input
              type="text"
              className="w-full px-4 py-2 text-gray-700 bg-transparent focus:outline-none text-lg"
              placeholder="Search degree, course or university..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button
              onClick={handleSearch}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full ml-2 font-medium"
            >
              Search
            </button>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => navigate("/login")}
              className="bg-white text-blue-700 px-5 py-2 rounded-full font-semibold hover:bg-blue-50"
            >
              Login / Register
            </button>
            <button
              onClick={() => navigate("/bookdemo")}
              className="bg-white text-blue-700 px-5 py-2 rounded-full font-semibold shadow hover:bg-blue-50"
            >
              🎓 Book Home Demo
            </button>
          </div>
        </div>
      </div>

      {/* Courses Section */}
      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-6">Select Best Programs</h2>
          <p className="text-gray-600 mb-12">Pick the right program to unlock your future today!</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div key={course.title} className="relative bg-white p-8 rounded-2xl shadow hover:shadow-xl transition text-center">
                <span className="absolute top-3 right-3 px-3 py-1 text-xs font-semibold rounded-full bg-blue-500 text-white">
                  {course.tag}
                </span>
                <h3 className="text-2xl font-bold text-blue-700 mb-2">{course.title}</h3>
                <p className="text-gray-600">{course.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* View Colleges */}
      <div className="bg-white py-8">
        <div className="max-w-7xl mx-auto text-center">
          <button
            onClick={() => navigate("/listofcollege")}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold shadow"
          >
            View All Colleges
          </button>
        </div>
      </div>

      {/* Top Universities Comparison */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-4xl font-bold text-blue-800">🎓 Top 5 Online Universities</h2>
            <button
              onClick={handleCompare}
              disabled={selectedColleges.length < 2}
              className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-lg font-semibold disabled:opacity-50"
            >
              Compare Selected ({selectedColleges.length})
            </button>
          </div>
          <div className="overflow-x-auto bg-white rounded-2xl shadow-lg">
            <table className="min-w-full text-center">
              <thead>
                <tr className="bg-blue-800 text-white">
                  <th></th>
                  <th className="py-3 px-6">University Name</th>
                  <th className="py-3 px-6">Ranking</th>
                  <th className="py-3 px-6">Rating</th>
                  <th className="py-3 px-6">Fee</th>
                </tr>
              </thead>
              <tbody>
                {colleges.map((c) => (
                  <tr key={c.name} className="border-b hover:bg-gray-100">
                    <td className="py-4 px-6">
                      <input
                        type="checkbox"
                        className="h-5 w-5 text-blue-600"
                        checked={selectedColleges.includes(c.name)}
                        onChange={() => handleCheckbox(c.name)}
                      />
                    </td>
                    <td className="py-4 px-6 font-semibold">{c.name}</td>
                    <td className="py-4 px-6">{c.ranking}</td>
                    <td className="py-4 px-6">{"★".repeat(Math.floor(c.rating))}{c.rating % 1 !== 0 && "★"}</td>
                    <td className="py-4 px-6">{c.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Study Cities */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-8">🏫 Study Cities Across India</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            Find top universities located across major Indian education hubs.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {cities.map((place, idx) => (
              <div key={idx} className="bg-gray-100 rounded-2xl p-6 shadow-md hover:shadow-lg transition text-center">
                <div className="text-4xl text-blue-800 mb-3"><FaUniversity /></div>
                <h3 className="text-lg font-semibold text-gray-800">{place.city}</h3>
                <p className="text-gray-500 mt-1">{place.state}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditation & Recognition (Scrolling Section) */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-8">📜 Accreditation & Recognition</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            We only partner with universities that are recognized and accredited by the top education authorities in India.
          </p>

          <div className="overflow-hidden relative">
            <div className="flex gap-8 animate-marquee whitespace-nowrap">
              {[...Array(2)].flatMap(() => [
                { src: "/ugc.png", label: "UGC Approved" },
                { src: "/aicte.png", label: "AICTE Recognized" },
                { src: "/naac.png", label: "NAAC Accredited" },
                { src: "/iso.png", label: "ISO Certified" },
              ]).map((item, idx) => (
                <div
                  key={idx}
                  className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition min-w-[200px] flex-shrink-0 text-center"
                >
                  <img src={item.src} alt={item.label} className="w-20 h-20 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-700">{item.label}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-10">🚀 Meet Our Visionary Founders</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            The minds behind UniFost are committed to revolutionizing online education and empowering learners across India.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition text-center">
              
              <h3 className="text-2xl font-bold text-blue-800 mb-2">Priyansh Mishra</h3>
              <p className="text-gray-600 mb-4 text-sm">Co-Founder & Director</p>
              <p className="text-gray-500">
                Priyansh Mishra, a visionary leader committed to revolutionizing education through innovation and accessibility, has poured his heart, energy, and vision into building UniFost with unwavering passion and dedication.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition text-center">
              <img
                src="/aman.jpg"
                alt="Aman Pawar"
                className="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-blue-500"
              />
              <h3 className="text-2xl font-bold text-blue-800 mb-2">Aman Pawar</h3>
              <p className="text-gray-600 mb-4 text-sm">Co-Founder & Director</p>
              <p className="text-gray-500">
                Aman Pawar is the driving force behind UniFost—blending vision with action, and passion with purpose. His tireless efforts and hands-on leadership have shaped a platform that puts students first.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Landing;
