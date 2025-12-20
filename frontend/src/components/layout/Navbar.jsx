import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { removeToken } from "../../utils/token";

const Navbar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const userName = localStorage.getItem("name") || "User";

  const logout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-md border-b border-gray-200">
      <div className="container mx-auto px-6 py-4 max-w-6xl">
        <div className="flex justify-between items-center">
          <Link
            to="/dashboard"
            className="text-2xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all"
          >
            TaskFlow
          </Link>

          {/* Right Section */}
          <div className="flex items-center gap-6">
            <Link
              to="/dashboard"
              className="text-gray-700 hover:text-indigo-600 font-medium transition"
            >
              Tasks
            </Link>

            {/* User Dropdown */}
            <div className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white flex items-center justify-center font-semibold shadow-md hover:scale-105 transition"
              >
                {userName.charAt(0).toUpperCase()}
              </button>

              {open && (
                <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                  <div className="px-4 py-3 border-b">
                    <p className="text-sm text-gray-500">Signed in as</p>
                    <p className="font-semibold text-gray-800 truncate">
                      {userName}
                    </p>
                  </div>

                  <Link
                    to="/profile"
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                  >
                    Profile
                  </Link>

                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition font-medium"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
