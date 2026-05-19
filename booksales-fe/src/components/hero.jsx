import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-screen-xl mx-auto px-4 py-20 lg:grid lg:grid-cols-2 lg:gap-16 items-center">

        {/* Left */}
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 mb-6 text-xs font-semibold text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-full border border-indigo-100 dark:border-indigo-800">
            📚 Toko Buku Online
          </span>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white">
            Temukan Buku Favoritmu,{" "}
            <span className="text-indigo-600">Mulai Hari Ini</span>
          </h1>

          <p className="mt-5 text-base text-gray-500 dark:text-gray-400 leading-relaxed max-w-md">
            Novel, teknologi, bisnis, hingga pengembangan diri — semua tersedia
            untuk menemani perjalanan belajarmu.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/books"
              className="px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
            >
              Jelajahi Buku
            </Link>
            <Link
              to="/about"
              className="px-5 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              Tentang Kami
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-10 flex gap-8 pt-8 border-t border-gray-100 dark:border-gray-800">
            {[
              { num: "1000+", label: "Koleksi Buku" },
              { num: "500+",  label: "Pelanggan Aktif" },
              { num: "24/7",  label: "Akses Online" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-indigo-600">{s.num}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="mt-12 lg:mt-0 relative">
          <div className="absolute inset-0 bg-indigo-50 dark:bg-indigo-900/10 rounded-3xl translate-x-3 translate-y-3" />
          <img
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
            alt="Bookstore"
            className="relative rounded-2xl shadow-md object-cover w-full h-[440px]"
          />
        </div>

      </div>
    </section>
  );
}
