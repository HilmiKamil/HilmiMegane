import { Link } from "react-router-dom";

const stats = [
  { num: "2.400+", label: "Judul buku tersedia" },
  { num: "12.000+", label: "Pembaca setia" },
  { num: "5 Tahun", label: "Melayani pembaca" },
];

const values = [
  {
    icon: "📚",
    title: "Kualitas Buku",
    desc: "Kami menyediakan buku pilihan terbaik dari berbagai kategori.",
  },
  {
    icon: "🤍",
    title: "Pelayanan Ramah",
    desc: "Kami siap membantu kamu menemukan buku favoritmu.",
  },
  {
    icon: "🚚",
    title: "Pengiriman Cepat",
    desc: "Pesanan dikirim dengan cepat dan aman ke seluruh Indonesia.",
  },
  {
    icon: "🔒",
    title: "Transaksi Aman",
    desc: "Keamanan data dan pembayaran selalu menjadi prioritas kami.",
  },
];

const team = [
  {
    name: "Ahmad Rizal",
    role: "Founder",
  },
  {
    name: "Dina Safitri",
    role: "Editor",
  },
  {
    name: "Budi Prakoso",
    role: "Developer",
  },
];

export default function AboutUs() {

  const token = localStorage.getItem("accessToken");

  return (
    <section className="bg-gray-50 dark:bg-gray-900 min-h-screen py-14">
      <div className="max-w-6xl mx-auto px-4">
        {/* HERO */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center px-4 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium dark:bg-indigo-900/30 dark:text-indigo-300">
            About Us
          </span>

          <h1 className="mt-5 text-4xl font-bold text-gray-900 dark:text-white leading-tight">
            Tempat terbaik untuk
            <span className="text-indigo-600"> menemukan buku favoritmu</span>
          </h1>

          <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg">
            Kami percaya bahwa setiap buku membawa cerita dan inspirasi baru
            bagi setiap pembacanya.
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-14">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 text-center shadow-sm"
            >
              <h2 className="text-3xl font-bold text-indigo-600">
                {item.num}
              </h2>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* STORY */}
        <div className="mt-16 bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 p-8 md:p-10 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Cerita Kami
          </h2>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Berawal dari kecintaan terhadap dunia literasi, kami membangun toko
            buku digital yang memudahkan semua orang menemukan bacaan terbaik.
            Kami ingin menciptakan pengalaman membaca yang nyaman, mudah, dan
            menyenangkan untuk semua kalangan.
          </p>

          <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
            Dengan ribuan koleksi buku dan pelayanan terbaik, kami terus tumbuh
            bersama para pembaca di seluruh Indonesia.
          </p>
        </div>

        {/* VALUES */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Nilai Kami
            </h2>

            <p className="mt-3 text-gray-500 dark:text-gray-400">
              Hal yang selalu kami utamakan dalam melayani pembaca.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {values.map((item, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-900/30 text-2xl mb-4">
                  {item.icon}
                </div>

                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* TEAM */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Tim Kami
            </h2>

            <p className="mt-3 text-gray-500 dark:text-gray-400">
              Orang-orang hebat di balik website ini.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 text-center shadow-sm"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-xl font-bold text-indigo-600">
                  {member.name.charAt(0)}
                </div>

                <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
                  {member.name}
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 bg-indigo-600 rounded-3xl p-10 text-center text-white">
          <h2 className="text-3xl font-bold">
            Mulai perjalanan membaca kamu
          </h2>

          <p className="mt-3 text-indigo-100">
            Temukan ribuan buku menarik untuk menemani harimu.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/books"
              className="px-6 py-3 rounded-xl bg-white text-indigo-600 font-medium hover:bg-gray-100 transition"
            >
              Jelajahi Buku
            </Link>

            {!token && (
              <Link
                to="/register"
                className="px-6 py-3 rounded-xl border border-white text-white font-medium hover:bg-white hover:text-indigo-600 transition"
              >
                Daftar Sekarang
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}