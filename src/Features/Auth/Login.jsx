import React, { useState } from "react";
import API, { authAPI } from "../../axios";
import { useNavigate, Link } from "react-router-dom";
import { FaUserGraduate, FaBookOpen, FaLaptopCode, FaUniversity, FaEnvelope, FaLock } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
  const response = await authAPI.login({ email, password });
  console.log("Login success", response.data);
  navigate("/");
} catch (error) {
  console.error("Login failed", error.response?.data);
  setError(error.response?.data?.message || "Login failed");
}

  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4">
      <div className="flex space-x-6 text-blue-400 text-4xl mb-8">
        <FaUserGraduate />
        <FaBookOpen />
        <FaLaptopCode />
        <FaUniversity />
      </div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Welcome Back, Learner! 🎓
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <InputField icon={<FaEnvelope />} type="email" value={email} onChange={setEmail} placeholder="Email Address" />
          <InputField icon={<FaLock />} type="password" value={password} onChange={setPassword} placeholder="Password" />

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-6">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline font-bold">Register Here</Link>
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

export default Login;
