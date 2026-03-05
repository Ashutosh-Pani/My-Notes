import React from "react";

const Navbar = ({ user, onLogin, onSignup, onLogout, onSearch }) => {
  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex items-center justify-between">
      {/* Brand */}
      <div className="text-xl font-bold">Note App</div>

      {/* Search Box */}
      <div className="flex-1 mx-6">
        <input
          type="text"
          placeholder="Search notes..."
          onChange={(e) => onSearch(e.target.value)}
          className="w-full px-3 py-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400 text-black"
        />
      </div>

      {/* User Info & Actions */}
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="font-medium">Hello, {user.name}</span>
            <button
              onClick={onLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md font-semibold"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              onClick={onLogin}
              className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-md font-semibold"
            >
              Login
            </button>
            <button
              onClick={onSignup}
              className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md font-semibold"
            >
              Signup
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;