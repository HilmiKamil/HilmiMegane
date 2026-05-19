import { Link } from "react-router-dom";

const categories = [
  { name: "Novel",            icon: "📖", color: "bg-rose-50   dark:bg-rose-900/20   text-rose-500" },
  { name: "Teknologi",        icon: "💻", color: "bg-sky-50    dark:bg-sky-900/20    text-sky-500" },
  { name: "Bisnis",           icon: "📊", color: "bg-amber-50  dark:bg-amber-900/20  text-amber-500" },
  { name: "Self Improvement", icon: "🌱", color: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500" },
  { name: "Komik",            icon: "🎨", color: "bg-purple-50 dark:bg-purple-900/20 text-purple-500" },
  { name: "Sejarah",          icon: "🏛️", color: "bg-orange-50 dark:bg-orange-900/20 text-orange-500" },
];

export default function Categories() {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-16">
      <div className="max-w-screen-xl mx-auto px-4">

        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Kategori Populer
          </h2>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Temukan buku berdasarkan minat favoritmu
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((cat) => (
            <Link
              to="/books"
              key={cat.name}
              className="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 text-center hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-sm transition-all"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 text-lg ${cat.color}`}>
                {cat.icon}
              </div>
              <p className="text-sm font-semibold text-gray-700 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {cat.name}
              </p>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
