import { Link, useNavigate } from "react-router-dom";
import { removeToken } from "../../utils/token";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-200">
      <div className="container mx-auto px-6 py-4 max-w-6xl">
        <div className="flex justify-between items-center">
          <Link to="/dashboard" className="font-cursive text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all">
            AbleSpace
          </Link>

          <div className="flex gap-6 items-center">
            <Link
              to="/dashboard"
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
            >
              Tasks
            </Link>
            <Link
              to="/profile"
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
            >
              Profile
            </Link>

            <button
              onClick={logout}
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-5 py-2 rounded-lg font-semibold hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
