import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

const EnquiryForm = () => {
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    university: "",
    course: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const university = params.get("university") || "";
    const course = params.get("course") || "";

    setFormData((prev) => ({
      ...prev,
      university,
      course,
    }));
  }, [location.search]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("https://mern-backend-production-a933.up.railway.app/enquiry", formData);
      console.log("✅ Enquiry Submitted:", res.data);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        university: "",
        course: "",
        message: "",
      });
    } catch (error) {
      console.error("❌ Error submitting enquiry:", error);
      alert("Something went wrong while submitting. Please try again.");
    }
  };

  return (
    <section className="bg-gray-100 py-14 px-4">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">
          Student Enquiry Form
        </h2>

        {submitted ? (
          <div className="text-green-600 text-center text-lg font-semibold">
            🎉 Thank you! Our team will connect with you soon.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block mb-1 font-medium text-gray-700">Full Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium text-gray-700">Email Address</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium text-gray-700">Phone Number</label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium text-gray-700">Interested Course</label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a course</option>
                <option value="BBA">BBA</option>
                <option value="BCA">BCA</option>
                <option value="B.Com">B.Com</option>
                <option value="MBA">MBA</option>
                <option value="MCA">MCA</option>
                <option value="MA">MA</option>
                <option value="BA">BA</option>
                <option value="M.Com">M.Com</option>
              </select>
            </div>

            <div>
              <label className="block mb-1 font-medium text-gray-700">University</label>
              <input
                type="text"
                name="university"
                value={formData.university}
                readOnly
                className="w-full px-4 py-2 border rounded-md bg-gray-100 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium text-gray-700">Message (Optional)</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder="Any specific query or details..."
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold transition"
              >
                Submit Enquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default EnquiryForm;
