import { Link, useNavigate } from "react-router-dom";
import { logout } from "../_services/auth";
import logo from "../assets/logo.png";

export default function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("accessToken");
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const handleLogout = async () => {
    if (token) {
      await logout({ token, userInfo });

      localStorage.removeItem("userInfo");
      localStorage.removeItem("accessToken");
    }

    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200 dark:bg-gray-900/90 dark:border-gray-800">
      <nav className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2.5 group">
            {/* Fallback logo jika gambar gagal load */}
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
                <img
                  src={logo}
                  alt="HilmiMegane"
                  className="w-full h-full object-contain rounded-lg"
                />
            </div>

            <span className="text-base font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              HilmiMegane
            </span>
          </Link>

          {/* MENU */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link
              to="/"
              className="text-gray-700 hover:text-indigo-600 transition dark:text-gray-200"
            >
              Home
            </Link>

            <Link
              to="/books"
              className="text-gray-700 hover:text-indigo-600 transition dark:text-gray-200"
            >
              Books
            </Link>

            {/* TAMPILKAN HANYA JIKA LOGIN */}
            {token && (
              <>
                <Link
                  to="/books/history"
                  className="text-gray-700 hover:text-indigo-600 transition dark:text-gray-200"
                >
                  History
                </Link>

                <Link
                  to="/books/cart"
                  className="text-gray-700 hover:text-indigo-600 transition dark:text-gray-200"
                >
                  Cart
                </Link>
              </>
            )}

            <Link
              to="/about"
              className="text-gray-700 hover:text-indigo-600 transition dark:text-gray-200"
            >
              About
            </Link>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3">
            {token && userInfo ? (
              <>
                <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                  <span className="text-sm font-medium text-indigo-700 dark:text-indigo-200">
                    {userInfo.name}
                  </span>
                </div>

                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-red-500 hover:bg-red-600 text-white transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 dark:text-gray-200"
                >
                  Masuk
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition shadow-sm"
                >
                  Bergabung
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}