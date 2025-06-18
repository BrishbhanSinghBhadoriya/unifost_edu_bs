import React from "react";

const Settings = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 space-y-8">
        <h1 className="text-3xl font-semibold text-gray-800 border-b pb-4">Student Settings</h1>

        {/* Profile Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">Email Address</label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Profile Picture Upload */}
          <div className="text-center">
            <img
              src="https://via.placeholder.com/100"
              alt="Profile"
              className="mx-auto rounded-full w-24 h-24 object-cover mb-4"
            />
            <label className="block text-sm font-medium text-gray-600 mb-1">Profile Picture</label>
            <input type="file" className="block w-full text-sm text-gray-500 file:mt-2" />
          </div>
        </div>

        {/* Academic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-600">Academic Year</label>
            <select className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">Preferred Stream</label>
            <select className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
              <option>Engineering</option>
              <option>Management</option>
              <option>Computer Applications</option>
              <option>Arts</option>
              <option>Science</option>
            </select>
          </div>
        </div>

        {/* Notification Settings */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">Notifications</label>
          <div className="space-y-3">
            {["Course updates", "New messages", "Announcements"].map((item, idx) => (
              <div key={idx} className="flex items-center space-x-2">
                <input type="checkbox" id={item} className="accent-blue-600" />
                <label htmlFor={item} className="text-gray-700 text-sm">
                  Notify me about {item.toLowerCase()}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="text-right pt-4 border-t">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
