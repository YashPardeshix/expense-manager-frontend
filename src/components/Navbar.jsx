import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white/80 backdrop-blur border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex justify-between items-center px-4 sm:px-6 py-3">
        <Link
          to="/"
          className="text-lg sm:text-xl font-semibold text-gray-900 hover:text-blue-600 transition-colors"
        >
          Expense Manager
        </Link>

        {isAuthenticated ? (
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              Hi,{" "}
              <span className="font-medium">
                {user?.username || user?.email}
              </span>
            </span>
            <button
              onClick={handleLogout}
              className="text-sm bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-md shadow-sm transition-colors"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <Link
              to="/login"
              className="text-sm text-gray-700 hover:text-blue-600 transition-colors"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md shadow-sm transition-colors"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
