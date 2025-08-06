import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { authAPI } from "../../axios";

const Landing = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [selectedColleges, setSelectedColleges] = useState([]);
  const [showForm, setShowForm] = useState(true);
  const [atTop, setAtTop] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    courses: "",
    university: "",
    Exprince: "",
    qualification: "",
  });

  const [formStatus, setFormStatus] = useState({
    loading: false,
    success: null,
    error: null,
  });

  const courses = [
    { title: "MBA Online", desc: "Gain strategic skills from top universities", tag: "Popular" },
    { title: "BCA Online", desc: "Build a career in software development", tag: "Trending" },
    { title: "MCA Online", desc: "Advance in tech with flexible learning", tag: "Top Rated" },
    { title: "BBA Online", desc: "Management fundamentals for the digital age", tag: "Career Starter" },
    { title: "M.Com Online", desc: "Deepen commerce expertise", tag: "Best Value" },
    { title: "BA Online", desc: "Explore diverse specializations", tag: "Literature" },
  ];

  const colleges = [
    { name: "Amity University Online", ranking: "Top 10", fee: "₹1.2L - ₹2.5L" },
    { name: "Manipal University Online", ranking: "Top 5", fee: "₹1.5L - ₹3L" },
    { name: "Lovely Professional University Online", ranking: "Top 20", fee: "₹90K - ₹2L" },
    { name: "University of Petroleum and Energy Studies Online", ranking: "Top 15", fee: "₹1.8L - ₹3.2L" },
    { name: "Narsee Monjee Institute of Management Studies Online", ranking: "Top 8", fee: "₹2L - ₹3.5L" },
    { name: "Sharda University Online", ranking: "Top 30", fee: "₹80K - ₹1.5L" },
    { name: "Dr. DY Patil Online", ranking: "Top 25", fee: "₹1.1L - ₹2.2L" },
    { name: "Jain University Online", ranking: "Top 12", fee: "₹1.3L - ₹2.6L" },
  ];

  const cities = [
  { city: "Delhi", state: "Delhi", img: "/delhi.png" },
  { city: "Mumbai", state: "Maharashtra", img: "/mumbai.png" },
  { city: "Bangalore", state: "Karnataka", img: "/banglore.png" },
  { city: "Chennai", state: "Tamil Nadu", img: "/chennai.png" },
  { city: "Hyderabad", state: "Telangana", img: "/hyderabad.png" },
  { city: "Pune", state: "Maharashtra", img: "/pune.png" },
  { city: "Kolkata", state: "West Bengal", img: "/kolkata.png" },
  { city: "Ahmedabad", state: "Gujarat", img: "/ahemdabad.png" },
];


  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ loading: true, success: null, error: null });

    try {
      const res = await authAPI.register(formData);

      if (res.data.success) {
        setFormStatus({
          loading: false,
          success: "Registration successful!",
          error: null,
        });

        // ✅ Hide form after success
        setShowForm(false);

        // Reset form data
        setFormData({
          name: "",
          email: "",
          phone: "",
          courses: "",
          university: "",
          Exprince: "",
          qualification: "",
        });
      } else {
        setFormStatus({
          loading: false,
          success: null,
          error: res.data.message || "Registration failed.",
        });
      }
    } catch (err) {
      console.error("Registration error:", err);
      setFormStatus({
        loading: false,
        success: null,
        error: err.response?.data?.message || "Network error.",
      });
    }
  };

  const sentences = [
    "Explore UGC‑approved Online Degrees from Top Indian Universities.",
    "Get Personalized Guidance to Choose the Right Course for Your Career.",
    "Connect with Experts for Free Counseling and University Comparisons.",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSentenceIndex((prev) => (prev + 1) % sentences.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const isAtTop = scrollTop < 200;
      setAtTop(isAtTop);

      // ✅ Only auto-show form if not already registered
      if (!formStatus.success) {
        setShowForm(isAtTop);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [formStatus.success]);

  const handleCheckbox = (name) => {
    setSelectedColleges((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const handleCompare = () => {
    if (selectedColleges.length >= 2 && selectedColleges.length <= 3) {
      const url = `/compare?universities=${encodeURIComponent(selectedColleges.join(","))}`;
      navigate(url);
    }
  };

  

  return (
    <>
      <Helmet>
        <title>UniFost | Online Degree Guidance</title>
      </Helmet>
      {/* Hero Section */}
      <div className="relative h-[85vh] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center animate-zoomSlow" style={{ backgroundImage: "url('/banner3.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-transparent" />
        <div className="relative z-10 flex flex-col items-center justify-center text-white h-full px-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold mb-6 drop-shadow-md transition-opacity">
            {sentences[currentSentenceIndex]}
          </h1>
          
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

   {/* Section changed: Select Best Programs */}
      <section className="bg-white-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 text-center mb-4">Select Best Programs</h2>
          <p className="text-gray-600 mb-10 text-center max-w-2xl mx-auto">Pick the right program to unlock your future today!</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {courses.map((course, idx) => (
              <div
                key={course.title}
                onClick={() => {
                  const lower = course.title.toLowerCase();
                  if (lower.includes("mba")) navigate("/mba-online");
                  else if (lower.includes("bca")) navigate("/bca-online");
                  else if (lower.includes("mca")) navigate("/mca-online");
                  else if (lower.includes("bba")) navigate("/bba-online");
                  else if (lower.includes("m.com") || lower.includes("mcom")) navigate("/mcom-online");
                  else if (lower.includes("ba")) navigate("/ba-online");
                  else navigate(`/search?query=${encodeURIComponent(course.title)}`);
                }}
                className="cursor-pointer bg-white border border-blue-100 hover:border-blue-400 hover:bg-blue-50 transition rounded-xl px-6 py-5 text-sm text-blue-800 font-medium shadow-sm text-center"
              >
                <div className="text-lg font-semibold mb-1">{course.title}</div>
                <div className="text-gray-500 text-xs">{course.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      
      {/* Partner Universities Carousel */}
      <section className="bg-white-50 py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-6">🏛 Explore Over Universities</h2>
          <p className="text-center text-gray-600 mb-10">Trusted by students | Google Rated | Expert Mentors</p>
          <div className="overflow-hidden relative">
            <div className="flex gap-6 animate-[scroll_30s_linear_infinite] whitespace-nowrap">
              {[...Array(2)].flatMap((_, i) => [
                { src: "/amity1.png", name: "Amity University", link: "/amity" },
                { src: "/manipal1.png", name: "Manipal University", link: "/manipal" },
                { src: "/lpu1.png", name: "Lovely Professional University", link: "/lpu" },
                { src: "/sharda1.png", name: "Sharda University", link: "/sharda" },
                { src: "/upes1.png", name: "UPES", link: "/upes" },
                { src: "/vgu1.png", name: "Vivekananda Global University", link: "/vgu" },
                { src: "/nmims1.png", name: "NMIMS", link: "/nmims" },
                { src: "/jain1.png", name: "Jain University", link: "/jain" },
                { src: "/dypatil1.png", name: "Dr. DY Patil University", link: "/dypatil" },
              ].map((uni, idx) => (
                <div key={`uni-${i}-${idx}`} className="bg-white border shadow rounded-xl min-w-[200px] max-w-[200px] h-64 flex flex-col items-center justify-start overflow-hidden hover:shadow-lg transition">
                  <Link to={uni.link} className="h-[70%] w-full flex items-center justify-center overflow-hidden">
                    <img src={uni.src} alt={uni.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="h-[30%] w-full flex flex-col items-center justify-center px-2 text-center">
                    <p className="text-sm font-medium text-gray-800 font-serif italic leading-tight mb-1">{uni.name}</p>
                    <Link to={`/enquiry?university=${encodeURIComponent(uni.name)}`} className="text-xs bg-blue-600 text-white px-3 py-1 rounded-full hover:bg-blue-700 transition font-semibold">Apply Now</Link>
                  </div>
                </div>
              )))}
            </div>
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

      {/* Platform Support Section */}
<section className="bg-white py-16 px-6">
  <div className="max-w-7xl mx-auto text-center">
    <h2 className="text-4xl font-bold text-gray-900 mb-12">
      Platform That Supports You End-to-End
    </h2>

    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-8 gap-8 items-center justify-center">
      {[
        { icon: "/counsellor.png", title: "Expert Counsellors",  },
        { icon: "/university.png", title: "Top Universities", },
        { icon: "/video.png", title: "Video Counselling" },
         { icon: "/counselling1.png", title: "Home Counselling" },
        { icon: "/qa.png", title: "Q&A Panel" },
        { icon: "/post.png", title: "Post Admission Guide" },
        { icon: "/verify.png", title: "Verify Your University" },
        { icon: "/career.png", title: "Career Guidance" },
        
      ].map((item, idx) => (
        <div key={idx} className="flex flex-col items-center text-center">
          {item.stat && (
            <div className="text-green-500 font-bold text-lg mb-1">
              {item.stat}
            </div>
          )}
          <img
            src={item.icon}
            alt={item.title}
            className="w-12 h-12 mb-2 object-contain"
          />
          <p className="text-sm font-medium text-gray-700">{item.title}</p>
        </div>
      ))}
    </div>
  </div>
</section>


{/* Top Universities Comparison - Compact Card View */}
<section className="bg-white py-14 px-4">
  <div className="max-w-7xl mx-auto">
    {/* Header */}
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
      <h2 className="text-3xl md:text-4xl font-bold text-blue-800">
        🎓 Compare Online Universities
      </h2>
      <button
        onClick={handleCompare}
        disabled={selectedColleges.length < 2}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-semibold shadow-md transition disabled:opacity-40"
      >
        Compare Selected ({selectedColleges.length})
      </button>
    </div>

    {/* Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {colleges.map((c) => (
        <div
          key={c.name}
          className="bg-white rounded-xl p-5 shadow-lg hover:shadow-xl border-t-4 border-blue-600 transition-transform transform hover:-translate-y-1 duration-300"
        >
          {/* Title + Checkbox */}
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-md font-semibold text-gray-800 leading-tight">
              {c.name}
            </h3>
            <input
              type="checkbox"
              className="h-5 w-5 accent-blue-600"
              checked={selectedColleges.includes(c.name)}
              onChange={() => handleCheckbox(c.name)}
              title="Select to compare"
            />
          </div>

          {/* Info */}
          <div className="text-sm text-gray-700 space-y-2">
            <p>
              <span className="font-semibold text-gray-800">🏅 Ranking:</span> {c.ranking}
            </p>
            
            <p>
              <span className="font-semibold text-gray-800">💰 Fee:</span> {c.fee}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
   {/* Accreditation & Recognition */}
<section className="bg-white py-16 px-6">
  <div className="max-w-7xl mx-auto text-center">
    <h2 className="text-4xl font-bold text-blue-800 mb-8">📜 Accreditation & Recognition</h2>
    <p className="text-gray-600 max-w-2xl mx-auto mb-12">
      We only partner with universities that are recognized and accredited by the top education authorities in India and globally.
    </p>

    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
      {[
        { src: "/ugc.png", label: "UGC Approved", desc: "Recognized by the University Grants Commission for offering quality higher education." },
        { src: "/aicte.png", label: "AICTE Recognized", desc: "Approved by the All India Council for Technical Education for technical programs." },
        { src: "/naac.png", label: "NAAC Accredited", desc: "Accredited by NAAC for maintaining academic excellence and infrastructure." },
        { src: "/iso.png", label: "ISO Certified", desc: "Certified for quality management systems as per international standards." },
        { src: "/aiu.png", label: "AIU Member", desc: "Member of Association of Indian Universities promoting academic equivalence." },
        { src: "/nirf.png", label: "NIRF Ranked", desc: "Ranked under the National Institutional Ranking Framework." },
        { src: "/ioe.png", label: "IOE Recognized", desc: "Recognized as Institution of Eminence by the Government of India." },
        { src: "/crisil.png", label: "CRISIL Rated", desc: "Rating from CRISIL for academic and operational performance." },
        { src: "/icar.png", label: "ICAR Approved", desc: "Approved by the Indian Council of Agricultural Research." },
        { src: "/wes.png", label: "WES Recognized", desc: "Degrees recognized by World Education Services for global equivalency." },
        { src: "/nabh.png", label: "NABH Accredited", desc: "Applicable to healthcare programs with NABH compliance." },
        { src: "/iacbe.png", label: "IACBE Member", desc: "Member of the International Accreditation Council for Business Education." },
        { src: "/aacsb.png", label: "AACSB Accredited", desc: "Top-tier accreditation for business schools worldwide." },
        { src: "/qaa.png", label: "QAA Approved", desc: "Quality assurance by the UK-based QAA." },
        { src: "/wasc.png", label: "WASC Accredited", desc: "Accredited by the Western Association of Schools and Colleges." },
        { src: "/qs.png", label: "QS Ranked", desc: "Ranked in the QS World University Rankings." },
        { src: "/acu.png", label: "ACU Member", desc: "Member of the Association of Commonwealth Universities." },
        { src: "/unwto.png", label: "UNWTO Certified", desc: "Certified by United Nations World Tourism Organization." },
      ].map((item, idx) => (
        <div
          key={idx}
          className="bg-gray-100 p-4 rounded-xl shadow hover:shadow-lg hover:bg-gray-50 transition-all cursor-pointer flex flex-col items-center text-center"
          onClick={() => alert(`${item.label}\n\n${item.desc}`)}
        >
          <img src={item.src} alt={item.label} className="w-12 h-12 object-contain mb-2" />
          <h3 className="text-xs font-semibold text-gray-800">{item.label}</h3>
        </div>
      ))}
    </div>
  </div>
  </section>

    {/* Study Cities Carousel */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-8">🏫 Study Cities Across India</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            Explore top universities across India's major educational hubs.
          </p>
          <div className="overflow-hidden relative">
            <div className="flex gap-10 animate-[scroll_30s_linear_infinite] whitespace-nowrap">
              {[...Array(2)].flatMap((_, i) =>
                cities.map((city, idx) => (
                  <div key={`city-${i}-${idx}`} className="min-w-[150px] flex flex-col items-center text-center">
                    <img src={city.img} alt={city.city} className="w-16 h-16 object-contain mb-2" />
                    <p className="text-sm font-semibold text-gray-800">{city.city}</p>
                    <p className="text-xs text-gray-500">{city.state}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

 {/* Founders Section */}
<section className="bg-white-100 py-16 px-6">
  <div className="max-w-7xl mx-auto text-center">
    <h2 className="text-4xl font-bold text-blue-800 mb-10">🚀 Meet Our Visionary Founders</h2>
    <p className="text-gray-600 max-w-2xl mx-auto mb-12">
      The minds behind UniFost are committed to revolutionizing online education and empowering learners across India.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      
      {/* Priyansh */}
      <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition text-center">
        <img
          src="/priyansh.jpg"  // ✅ Make sure this image exists in your public folder
          alt="Priyansh Mishra"
          className="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-blue-500"
        />
        <h3 className="text-2xl font-bold text-blue-800 mb-2">Priyansh Mishra</h3>
        <p className="text-gray-600 mb-4 text-sm">Co-Founder & Director</p>
        <p className="text-gray-500">
          Priyansh Mishra, a visionary leader committed to revolutionizing education through innovation and accessibility, has poured his heart, energy, and vision into building UniFost with unwavering passion and dedication.
        </p>
      </div>

      {/* Aman */}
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


    <button
  onClick={() => navigate('/register')}
  className="fixed right-4 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-green-400 to-blue-500 text-white px-6 py-3 rounded-l-full shadow-xl hover:opacity-90 transition font-semibold z-50"
>
  Register
</button>

      
    </>
  );
};

export default Landing;