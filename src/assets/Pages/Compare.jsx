import React from "react";
import { useLocation } from "react-router-dom";

const colleges = [
  { name: "Amity University Online", ranking: 1, rating: 4.8, fee: "₹1.2–₹2.5 Lakh" },
  { name: "Manipal University Online", ranking: 2, rating: 4.7, fee: "₹1.0–₹2.2 Lakh" },
  { name: "NMIMS Global Access", ranking: 3, rating: 4.6, fee: "₹1.1–₹2.4 Lakh" },
  { name: "LPU Online", ranking: 4, rating: 4.5, fee: "₹0.9–₹1.8 Lakh" },
  { name: "DY Patil University Online", ranking: 5, rating: 4.4, fee: "₹0.85–₹1.7 Lakh" },
];

const Compare = () => {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const selected = params.get("universities")?.split(",") || [];

  const selectedData = colleges.filter(c => selected.includes(c.name));

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-blue-800 mb-10">
          Compare Selected Universities
        </h2>

        {selectedData.length < 2 ? (
          <p className="text-center text-gray-600">Please select at least 2 universities to compare.</p>
        ) : (
          <div className="overflow-auto">
            <table className="w-full text-left border rounded-xl bg-white shadow">
              <thead className="bg-blue-800 text-white">
                <tr>
                  <th className="py-3 px-6">Field</th>
                  {selectedData.map(college => (
                    <th key={college.name} className="py-3 px-6">{college.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr>
                  <td className="py-3 px-6 font-semibold">Ranking</td>
                  {selectedData.map(college => (
                    <td key={college.name} className="py-3 px-6">{college.ranking}</td>
                  ))}
                </tr>
                <tr className="bg-gray-50">
                  <td className="py-3 px-6 font-semibold">Rating</td>
                  {selectedData.map(college => (
                    <td key={college.name} className="py-3 px-6">{college.rating} ★</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-6 font-semibold">Fee</td>
                  {selectedData.map(college => (
                    <td key={college.name} className="py-3 px-6">{college.fee}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Compare;
