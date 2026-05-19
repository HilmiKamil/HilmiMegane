import { useEffect, useState } from "react";
import { deleteBook, getBooks } from "../../../_services/books";
import { getGenres } from "../../../_services/genres";
import { getAuthors } from "../../../_services/authors";
import { Link } from "react-router-dom";
import { bookImageStorage } from "../../../_api";

export default function AdminBooks() {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);

  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState(null);

useEffect(() => {
  const fetchData = async () => {
    try {
      const [booksData, genresData, authorsData] = await Promise.all([
        getBooks(),
        getGenres(),
        getAuthors(),
      ]);

      setBooks(booksData);
      setGenres(genresData);
      setAuthors(authorsData);
    } catch (error) {
      console.log(error);
    }
  };

  fetchData();
}, []);

  const getGenreName = (id) => {
    const genre = genres.find((genre) => genre.id === id);
    return genre ? genre.name : "Unknown Genre";
  };

  const getAuthorName = (id) => {
    const author = authors.find((author) => author.id === id);
    return author ? author.name : "Unknown Author";
  };

  const formatRupiah = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(price);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) return;

    try {
      await deleteBook(id);

      setBooks((prev) => prev.filter((book) => book.id !== id));

      setOpenId(null);
    } catch (error) {
      console.log(error);
      alert("Gagal menghapus buku");
    }
  };

  // ✅ Search Filter
  const filtered = books.filter((book) => {
    const q = search.toLowerCase();

    return (
      book.title?.toLowerCase().includes(q) ||
      getGenreName(book.genre_id).toLowerCase().includes(q) ||
      getAuthorName(book.author_id).toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Buku
          </h1>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {books.length} buku terdaftar
          </p>
        </div>

        <Link
          to="/admin/books/create"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>

          Tambah Buku
        </Link>
      </div>

      {/* SEARCH */}
      <div className="relative mb-5 max-w-sm">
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

      {/* TABLE */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                <th className="px-5 py-3 text-left font-medium">Buku</th>

                <th className="px-5 py-3 text-left font-medium">Genre</th>

                <th className="px-5 py-3 text-left font-medium">Author</th>

                <th className="px-5 py-3 text-left font-medium">Harga</th>

                <th className="px-5 py-3 text-left font-medium">Stock</th>

                <th className="px-5 py-3 text-right font-medium">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
              {filtered.length > 0 ? (
                filtered.map((book) => (
                  <tr
                    key={book.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/40 transition"
                  >
                    {/* BOOK */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={`${bookImageStorage}/books/${book.cover_photo}`}
                          alt={book.title}
                          className="w-12 h-16 object-cover rounded-md border border-gray-200 dark:border-gray-700"
                          onError={(e) => {
                            e.target.src =
                              "https://via.placeholder.com/80x120?text=No+Image";
                          }}
                        />

                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {book.title}
                          </p>

                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            ID: {book.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* GENRE */}
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                        {getGenreName(book.genre_id)}
                      </span>
                    </td>

                    {/* AUTHOR */}
                    <td className="px-5 py-4 text-gray-700 dark:text-gray-300">
                      {getAuthorName(book.author_id)}
                    </td>

                    {/* PRICE */}
                    <td className="px-5 py-4 font-medium text-gray-900 dark:text-white">
                      {formatRupiah(book.price)}
                    </td>

                    {/* STOCK */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                          book.stock <= 0
                            ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                            : book.stock <= 5
                            ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300"
                            : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                        }`}
                      >
                        {book.stock <= 0
                          ? "Habis"
                          : `${book.stock} stok`}
                      </span>
                    </td>

                    {/* ACTION */}
                    <td className="px-5 py-4 text-right relative">
                      <button
                        onClick={() =>
                          setOpenId(openId === book.id ? null : book.id)
                        }
                        className="inline-flex items-center justify-center p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <svg
                          className="w-5 h-5 text-gray-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                        </svg>
                      </button>

                      {openId === book.id && (
                        <div className="absolute right-5 mt-2 z-20 w-40 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg overflow-hidden">
                          <Link
                            to={`/admin/books/edit/${book.id}`}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>

                            Edit
                          </Link>

                          <button
                            onClick={() => handleDelete(book.id)}
                            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>

                            Hapus
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-gray-500 dark:text-gray-400"
                  >
                    {search
                      ? `Tidak ada hasil untuk "${search}"`
                      : "Belum ada data buku"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}