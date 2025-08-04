import React from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet";
import { FaStar, FaCheck, FaTimes } from "react-icons/fa";

// Corrected Data Keys
const collegeData = {
  "Amity University Online": {
    Fee: "₹1.2–₹2.5 Lakh",
    Courses: ["MBA", "BBA", "MCA", "BCA", "M.Com", "BA"],
    Eligibility: "Graduation in any stream",
    Placement: "YES",
    Examination: "Online",
    Class: "Live Online Classes",
    NIRF: 32,
    Accreditation: ["UGC", "AICTE", "NAAC", "NIRF", "WASC", "AIU", "QAA", "QS", "ACU", "AACSB", "UNWTO"],
    NAAC: "A+",
    Rating: 4.8,
    WES: "Yes",
    EMI: "Available",
  },
  "Manipal University Online": {
    Fee: "₹1.0–₹2.2 Lakh",
    Courses: ["MBA", "BBA", "MCA", "BCA", "M.Com"],
    Eligibility: "Graduation in any stream",
    Placement: "YES",
    Examination: "Online",
    Class: "Live + Recorded",
    NIRF: 14,
    Accreditation: ["UGC", "AICTE", "NAAC", "AIU"],
    NAAC: "A+",
    Rating: 4.0,
    WES: "Yes",
    EMI: "Available",
  },
  "Narsee Monjee Institute of Management Studies Online": {
    Fee: "₹1.1–₹2.4 Lakh",
    Courses: ["MBA", "BBA", "M.Com"],
    Eligibility: "Graduation + Entrance",
    Placement: "YES",
    Examination: "Online",
    Class: "Recorded + Doubt Support",
    NIRF: 21,
    Accreditation: ["UGC", "NAAC", "AICTE"],
    NAAC: "A+",
    Rating: 3.5,
    WES: "Yes",
    EMI: "Available",
  },
  "Lovely Professional University Online": {
    Fee: "₹0.9–₹1.8 Lakh",
    Courses: ["MBA", "BBA", "MCA", "BCA", "M.Com", "MA"],
    Eligibility: "Graduation in any stream",
    Placement: "YES",
    Examination: "Online",
    Class: "Live + Recorded",
    NIRF: 27,
    Accreditation: ["UGC", "NAAC", "AICTE"],
    NAAC: "A++",
    Rating: 3.5,
    WES: "Yes",
    EMI: "Available",
  },
  "Dr. DY Patil Online": {
    Fee: "₹0.85–₹1.7 Lakh",
    Courses: ["MBA", "BBA", "MCA", "BCA", "M.Com"],
    Eligibility: "Graduation in any stream",
    Placement: "YES",
    Examination: "Online",
    Class: "Live + LMS Access",
    NIRF: 63,
    Accreditation: ["UGC", "AICTE", "NAAC"],
    NAAC: "A",
    Rating: 4.5,
    WES: "Yes",
    EMI: "Available",
  },
  "Jain University Online": {
    Fee: "₹1.3–₹1.4 Lakh",
    Courses: ["MBA", "BBA", "MCA", "BCA", "MA", "M.Com"],
    Eligibility: "Graduation in any stream",
    Placement: "YES",
    Examination: "Online",
    Class: "Live Interactive",
    NIRF: 65,
    Accreditation: ["UGC", "AICTE", "NAAC"],
    NAAC: "A++",
    Rating: 3.8,
    WES: "Yes",
    EMI: "Available",
  },
  "Sharda University Online": {
    Fee: "₹1.5–₹2.0 Lakh",
    Courses: ["MBA", "BBA", "MCA", "BCA"],
    Eligibility: "Graduation in any stream",
    Placement: "YES",
    Examination: "Online",
    Class: "Live + Mentorship",
    NIRF: 86,
    Accreditation: ["UGC", "AICTE", "NAAC"],
    NAAC: "A+",
    Rating: 4.0,
    WES: "Yes",
    EMI: "Available",
  },
  "University of Petroleum and Energy Studies Online": {
    Fee: "₹1.45–₹2.20 Lakh",
    Courses: ["MBA", "BBA", "MCA", "BCA", "M.Com"],
    Eligibility: "Graduation in any stream",
    Placement: "YES",
    Examination: "Online",
    Class: "Live + Self-paced",
    NIRF: 46,
    Accreditation: ["UGC", "AICTE", "NAAC"],
    NAAC: "A",
    Rating: 3.9,
    WES: "Yes",
    EMI: "Available",
  },
};

const ComparePage = () => {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const universities = params.get("universities")?.split(",") || [];

  const fields = [
    { label: "Courses", key: "Courses" },
    { label: "Eligibility", key: "Eligibility" },
    { label: "Fee", key: "Fee" },
    { label: "NAAC Grade", key: "NAAC" },
    { label: "Accreditation", key: "Accreditation" },
    { label: "Placement Support", key: "Placement" },
    { label: "Examination Mode", key: "Examination" },
    { label: "Class Type", key: "Class" },
    { label: "Rating", key: "Rating" },
    { label: "WES Approved", key: "WES" },
    { label: "EMI Option", key: "EMI" },
    { label: "NIRF Ranking", key: "NIRF" },
  ];

  const formatValue = (field, value) => {
    if (!value) return "N/A";
    if (Array.isArray(value)) return value.join(", ");
    if (field === "Rating") {
      return (
        <span className="inline-flex items-center gap-1 text-yellow-600 font-medium">
          {value} <FaStar className="text-yellow-500 text-sm" />
        </span>
      );
    }
    if (["WES", "EMI", "Placement"].includes(field)) {
      return typeof value === "string" &&
        ["yes", "available"].includes(value.toLowerCase()) ? (
        <FaCheck className="text-green-600 mx-auto text-lg" />
      ) : (
        <FaTimes className="text-red-500 mx-auto text-lg" />
      );
    }
    return value;
  };

  return (
    <main className="max-w-7xl mx-auto px-2 sm:px-4 py-6 sm:py-12">
      <Helmet>
        <title>Compare Top Online Universities in India | UniFost</title>
        <meta
          name="description"
          content="Compare top UGC-approved online universities like Amity, Manipal, NMIMS, LPU, and more. Get details on courses, fees, NAAC grade, placement, EMI, WES, and NIRF rank."
        />
        <meta
          name="keywords"
          content="Compare Online Universities, Online MBA Comparison, NAAC Grade, NIRF Ranking, EMI options, WES Approved, Online Degrees India"
        />
      </Helmet>

      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6 sm:mb-10">
        🎓 Compare Selected Universities
      </h1>

      {universities.length === 0 ? (
        <p className="text-center text-gray-500 text-base sm:text-lg">
          No universities selected for comparison.
        </p>
      ) : (
        <div className="overflow-auto max-w-full rounded-lg border border-gray-200 shadow-md">
          <table className="min-w-full text-left text-xs sm:text-sm md:text-base bg-white">
            <thead>
              <tr className="bg-gradient-to-r from-blue-600 to-blue-800 text-white sticky top-0 z-10">
                <th className="py-3 px-4 sticky left-0 bg-blue-700 z-20">Field</th>
                {universities.map((uni, idx) => (
                  <th
                    key={idx}
                    className="text-center py-3 px-4 border-l border-blue-600"
                  >
                    {uni}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-gray-800">
              {fields.map((field, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="py-3 px-4 font-semibold sticky left-0 bg-inherit backdrop-blur-sm border-t border-gray-200">
                    {field.label}
                  </td>
                  {universities.map((uni, i) => (
                    <td key={i} className="text-center py-3 px-4 border-t border-gray-200">
                      {formatValue(field.key, collegeData[uni]?.[field.key])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
};

export default ComparePage;
