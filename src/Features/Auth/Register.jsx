import React, { useState } from "react";
import axios from "axios";
import {
  FaUserGraduate,
  FaEnvelope,
  FaPhoneAlt,
  FaUniversity,
  FaLock,
} from "react-icons/fa";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    university: "",
    qualification: "",
    experience: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5001/api/auth/register", {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        course: formData.course,
        university: formData.university,
        qualification: formData.qualification,
        experience: formData.experience,
        password: formData.password,
      });

      setSuccess("Registration successful!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        course: "",
        university: "",
        qualification: "",
        experience: "",
        password: "",
        confirmPassword: "",
      });
    } catch (err) {
     console.error("❌ Registration error:", err.response?.data || err.message);
  setError(err.response?.data?.message || "Registration failed.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50 p-6 ">
      
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">Register</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          <InputField icon={<FaUserGraduate />} name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" />
          <InputField icon={<FaEnvelope />} type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" />
          <InputField icon={<FaPhoneAlt />} name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" />

          {/* Course Dropdown */}
          <DropdownField
            icon={<FaUniversity />}
            name="course"
            value={formData.course}
            onChange={handleChange}
            options={[
              "MBA Online",
              "BBA Online",
              "BCA Online",
              "MCA Online",
              "BA Online",
              "M.Com Online",
            ]}
            label="Select Course *"
          />

          {/* University Dropdown */}
          <DropdownField
            icon={<FaUniversity />}
            name="university"
            value={formData.university}
            onChange={handleChange}
            options={[
              "Amity University",
              "Manipal University",
              "Lovely Professional University",
              "Dr. DY Patil University",
              "Sharda University",
              "UPES",
              "Vivekananda Global University",
              "NMIMS",
              "Jain University",
            ]}
            label="Select University *"
          />

          <InputField icon={<FaUniversity />} name="qualification" value={formData.qualification} onChange={handleChange} placeholder="Last Qualification" />
          <InputField icon={<FaUniversity />} name="experience" value={formData.experience} onChange={handleChange} placeholder="Experience in Years" />
          <InputField icon={<FaLock />} type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" />
          <InputField icon={<FaLock />} type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm Password" />

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          {success && <p className="text-green-500 text-sm text-center">{success}</p>}

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

// Custom Input Field Component
const InputField = ({ icon, ...props }) => (
  <div className="flex items-center space-x-3 border px-4 py-2 rounded-md">
    <span className="text-gray-400">{icon}</span>
    <input
      {...props}
      className="w-full border-none focus:outline-none bg-transparent"
      required
    />
  </div>
);

// Custom Dropdown Field Component
const DropdownField = ({ icon, name, value, onChange, options, label }) => (
  <div className="flex items-center space-x-3 border px-4 py-2 rounded-md">
    <span className="text-gray-400">{icon}</span>
    <select
      name={name}
      value={value}
      onChange={onChange}
      className="w-full border-none focus:outline-none bg-transparent"
      required
    >
      <option value="">{label}</option>
      {options.map((option, idx) => (
        <option key={idx} value={option}>{option}</option>
      ))}
    </select>
  </div>
);

export default Register;