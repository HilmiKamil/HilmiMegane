import { useEffect, useState } from "react";
import { getBooks } from "../../../_services/books";
import { Link } from "react-router-dom";
import { bookImageStorage } from "../../../_api";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const booksData = await getBooks();
        setBooks(booksData);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(number);
  };

  // FILTER SEARCH
  const filtered = books.filter((book) => {
    const q = search.toLowerCase();

    return (
      book.title?.toLowerCase().includes(q) ||
      book.description?.toLowerCase().includes(q)
    );
  });

  return (
    <section className="bg-gray-50 py-8 dark:bg-gray-900 md:py-12">
      <div className="mx-auto max-w-screen-xl px-4">

        {/* SEARCH */}
        <div className="relative mb-6 max-w">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
            />
          </svg>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari buku..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* BOOK LIST */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {filtered.length > 0 ? (
            filtered.map((book) => (
              <div
                key={book.id}
                className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
              >
                {/* IMAGE */}
                <Link to={`/books/show/${book.id}`}>
                  <img
                    className="w-full object-cover rounded-lg"
                    src={`${bookImageStorage}/books/${book.cover_photo}`}
                    alt={book.title}
                  />
                </Link>

                {/* CONTENT */}
                <div className="mt-4">

                  {/* STOCK */}
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      book.stock > 0
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {book.stock > 0
                      ? `Ready Stock (${book.stock})`
                      : "Stock Habis"}
                  </span>

                  {/* TITLE */}
                  <Link to={`/books/show/${book.id}`}>
                    <h2 className="mt-3 text-lg font-semibold text-gray-900 dark:text-white hover:text-indigo-600 line-clamp-2">
                      {book.title}
                    </h2>
                  </Link>

                  {/* DESCRIPTION */}
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                    {book.description}
                  </p>

                  {/* FOOTER */}
                  <div className="mt-4 flex items-center justify-between">

                    <div>
                      <p className="text-xs text-gray-400">
                        Harga
                      </p>

                      <p className="text-lg font-bold text-indigo-600">
                        {formatRupiah(book.price)}
                      </p>
                    </div>

                    <Link
                      to={`/books/show/${book.id}`}
                      className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm hover:bg-indigo-700"
                    >
                      Detail
                    </Link>

                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                Buku tidak ditemukan
              </h2>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Coba gunakan kata kunci lain.
              </p>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}