import React, { useState } from 'react';
import { demoAPI } from '../../axios'; // ✅ Correct relative path
import {
  FaUser, FaEnvelope, FaPhoneAlt, FaCity, FaBookOpen, FaCheckCircle
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const BookDemo = () => {
  const [submitted, setSubmitted] = useState(false);
  const [sessionType, setSessionType] = useState('home');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    course: '',
  });
  const [errorMsg, setErrorMsg] = useState('');

  const fields = [
    { label: 'Full Name', name: 'name', type: 'text', icon: <FaUser /> },
    { label: 'Email', name: 'email', type: 'email', icon: <FaEnvelope /> },
    { label: 'Phone Number', name: 'phone', type: 'tel', icon: <FaPhoneAlt /> },
    { label: 'City', name: 'city', type: 'text', icon: <FaCity /> },
    { label: 'Interested Course', name: 'course', type: 'text', icon: <FaBookOpen /> },
  ];

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const payload = { ...formData, sessionType };
      await demoAPI.bookDemo(payload); // ✅ Correct usage
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setErrorMsg('Submission failed. Please try again.');
    }
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-indigo-200 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center">
          <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4 animate-bounce" />
          <h3 className="text-2xl font-bold text-green-600 mb-2">Session Booked!</h3>
          <p className="text-gray-700 mb-6">
            Thank you, <span className="font-semibold">{formData.name}</span>. We’ll contact you shortly for your <strong>{sessionType === 'home' ? 'home demo' : 'video call'}</strong>.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({ name: '', email: '', phone: '', city: '', course: '' });
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow transition"
          >
            Book Another Session
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-indigo-200 py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl p-10"
      >
        <h2 className="text-3xl font-bold text-center text-blue-800 mb-4 animate-pulse">
          🎓 Book a Demo Session
        </h2>

        {/* Session Type Toggle */}
        <div className="flex justify-center gap-4 mb-8">
          {['home', 'video'].map((type) => (
            <button
              key={type}
              onClick={() => setSessionType(type)}
              className={`px-6 py-2 rounded-full font-semibold ${
                sessionType === type ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'
              }`}
            >
              {type === 'home' ? 'Home Demo' : 'Video Call'}
            </button>
          ))}
        </div>

        <p className="text-gray-600 text-center mb-6">
          Fill out the form below for your {sessionType === 'home' ? 'home demo' : 'video call'} session.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {fields.map(f => (
            <div key={f.name} className="relative">
              <div className="absolute top-4 left-4 text-blue-600">{f.icon}</div>
              <input
                type={f.type}
                name={f.name}
                value={formData[f.name]}
                onChange={handleChange}
                required
                className="peer pl-12 w-full px-4 pt-6 pb-2 border border-gray-300 rounded-lg bg-white text-gray-800 placeholder-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={f.label}
              />
              <label className="absolute left-12 top-2 text-sm text-gray-500
                peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                transition-all">
                {f.label}
              </label>
            </div>
          ))}

          {errorMsg && <p className="text-red-500 text-center">{errorMsg}</p>}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 rounded-xl font-semibold text-lg shadow-lg transition duration-300"
          >
            🚀 Book {sessionType === 'home' ? 'Home Demo' : 'Video Call'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default BookDemo;
