import React, { useState } from "react";
import { authAPI } from "../../axios";
import { useNavigate, Link } from "react-router-dom";
import {
  FaUserGraduate,
  FaEnvelope,
  FaLock,
  FaUniversity,
  FaPhoneAlt,
  FaCalendarAlt,
} from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [course, setCourse] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await authAPI.register({
        name,
        email,
        phone,
        dob,
        gender,
        course,
        password,
        university: "", // Adding empty university field as it's required according to API docs
      });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center px-4">
      <div className="flex space-x-4 text-blue-400 text-4xl mb-6">
        <FaUserGraduate />
        <FaUniversity />
      </div>

      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Create Your Account 🎓
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField icon={<FaUserGraduate />} type="text" value={name} onChange={setName} placeholder="Full Name" />
          <InputField icon={<FaEnvelope />} type="email" value={email} onChange={setEmail} placeholder="Email Address" />
          <InputField icon={<FaPhoneAlt />} type="tel" value={phone} onChange={setPhone} placeholder="Phone Number" />
          <InputField icon={<FaCalendarAlt />} type="date" value={dob} onChange={setDob} />

          <div className="flex items-center space-x-3 border px-4 py-2 rounded-md">
            <span className="text-gray-400">Gender</span>
            <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full outline-none" required>
              <option value="">Select Gender</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </div>

          <InputField icon={<FaUniversity />} type="text" value={course} onChange={setCourse} placeholder="Interested Course" />
          <InputField icon={<FaLock />} type="password" value={password} onChange={setPassword} placeholder="Password" />
          <InputField icon={<FaLock />} type="password" value={confirmPassword} onChange={setConfirmPassword} placeholder="Confirm Password" />

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold transition"
          >
            Register
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline font-bold">Login Here</Link>
        </p>
      </div>
    </div>
  );
};

const InputField = ({ icon, type, value, onChange, placeholder }) => (
  <div className="flex items-center space-x-3 border px-4 py-2 rounded-md">
    <span className="text-gray-400">{icon}</span>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full outline-none"
      required
    />
  </div>
);

export default Register;
