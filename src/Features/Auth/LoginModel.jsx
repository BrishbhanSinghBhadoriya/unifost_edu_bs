import React from "react";
import { useNavigate } from "react-router-dom";

const LoginModal = ({ onClose }) => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white rounded-xl p-6 w-full max-w-sm text-center shadow-lg">
        <h2 className="text-xl font-bold mb-4 text-blue-700">Login Required</h2>
        <p className="mb-6 text-gray-600">You must be logged in to access this page.</p>
        <div className="flex justify-center gap-4">
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
          <button
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
