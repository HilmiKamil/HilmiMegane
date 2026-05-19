const testimonials = [
  {
    quote: "Website ini membantu saya menemukan buku teknologi yang sulit dicari. Tampilannya nyaman dan proses pembeliannya sangat mudah.",
    name:  "Muhamad Hilmi",
    role:  "Mahasiswa & Tech Enthusiast",
  },
  {
    quote: "Koleksinya lengkap banget! Saya yang suka self-improvement bisa menemukan semua buku yang dicari di sini dengan harga yang bersahabat.",
    name:  "Rina Aulia",
    role:  "Content Creator",
  },
  {
    quote: "Pembelian mudah, pembayaran lewat Midtrans sangat aman. Pengirimannya juga cepat. Sangat rekomendasikan!",
    name:  "Budi Santoso",
    role:  "Software Engineer",
  },
];

export default function Testimonial() {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-16">
      <div className="max-w-screen-xl mx-auto px-4">

        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Apa Kata Pembaca?
          </h2>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Dipercaya oleh ratusan pembaca aktif di seluruh Indonesia
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed flex-1 italic">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-gray-100 dark:border-gray-700">
                <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
