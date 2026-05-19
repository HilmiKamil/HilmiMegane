import { Link } from "react-router-dom";

export default function Footer() {
  const token = localStorage.getItem("accessToken");

  return (
    <footer className="bg-white border-t border-gray-200 dark:bg-gray-900 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* MENU */}
        <div className="flex justify-center">
          <ul className="flex flex-wrap justify-center gap-5 text-sm text-gray-600 dark:text-gray-300">

            <li>
              <Link
                to="/"
                className="hover:text-indigo-600 transition"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/books"
                className="hover:text-indigo-600 transition"
              >
                Books
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="hover:text-indigo-600 transition"
              >
                About
              </Link>
            </li>

            {/* TAMPIL JIKA SUDAH LOGIN */}
            {token && (
              <>
                <li>
                  <Link
                    to="/books/history"
                    className="hover:text-indigo-600 transition"
                  >
                    History
                  </Link>
                </li>

                <li>
                  <Link
                    to="/books/cart"
                    className="hover:text-indigo-600 transition"
                  >
                    Cart
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>

        {/* BOTTOM */}
        <div className="mt-8 pt-5 border-t border-gray-200 dark:border-gray-800 flex flex-col items-center justify-center gap-4 text-center">

          <p className="text-sm text-gray-500 dark:text-gray-400">
            © 2026 HilmiMegane. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
}