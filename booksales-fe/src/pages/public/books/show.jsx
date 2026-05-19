import { useEffect, useState } from "react";
import { showBook } from "../../../_services/books";
import { useNavigate, useParams, Link } from "react-router-dom";
import { bookImageStorage } from "../../../_api/index";
import { useCart } from "../../../context/CartContext";
import { getSnapToken } from "../../../_services/payment";

// ============================================================
// FORMAT RUPIAH
// ============================================================
const formatRupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);

export default function ShowBook() {
  // ============================================================
  // PARAMS
  // ============================================================
  const { id } = useParams();

  // ============================================================
  // STATE
  // ============================================================
  const [book, setBook] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [loading, setLoading] = useState(false);

  // ============================================================
  // HOOKS
  // ============================================================
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");
  const { addToCart, isInCart } = useCart();

  // ============================================================
  // FETCH BOOK
  // ============================================================
  useEffect(() => {
    const fetchData = async () => {
      try {
        const bookData = await showBook(id);
        setBook(bookData);
      } catch (error) {
        console.error(error);
        alert("Gagal mengambil data buku");
      }
    };

    fetchData();
  }, [id]);

  // ============================================================
  // CHECK CART STATUS
  // ============================================================
  useEffect(() => {
    setAddedToCart(isInCart(Number(id)));
  }, [id, isInCart]);

  // ============================================================
  // HANDLE BUY
  // ============================================================
  const handleBuy = async () => {
    if (!book) return;

    if (Number(book.stock) <= 0) {
      alert("❌ Stok buku habis");
      return;
    }

    if (!accessToken) {
      navigate("/login");
      return;
    }

    if (!window.snap) {
      alert("Midtrans belum dimuat");
      return;
    }

    setLoading(true);

    try {
      const response = await getSnapToken({
        book_id: book.id,
        quantity: quantity,
      });

      window.snap.pay(response.snap_token, {
        onSuccess: function (result) {
          console.log("SUCCESS:", result);
          alert("✅ Pembayaran berhasil!");
          navigate("/books/history");
        },

        onPending: function (result) {
          console.log("PENDING:", result);
          alert("⏳ Menunggu pembayaran");
        },

        onError: function (result) {
          console.log("ERROR:", result);
          alert("❌ Pembayaran gagal");
        },

        onClose: function () {
          alert("Popup pembayaran ditutup");
        },
      });
    } catch (error) {
      console.error(error);

      if (error.response?.status === 401) {
        alert("Silakan login terlebih dahulu.");
        navigate("/login");
      } else {
        alert(error.response?.data?.message || "Terjadi kesalahan.");
      }
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // HANDLE ADD TO CART
  // ============================================================
  const handleAddToCart = () => {
    if (!book) return;

    if (Number(book.stock) <= 0) {
      alert("❌ Stok buku habis");
      return;
    }

    if (!accessToken) {
      navigate("/login");
      return;
    }

    addToCart(book, quantity);
    setAddedToCart(true);
  };

  // ============================================================
  // LOADING STATE
  // ============================================================
  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <p className="text-gray-500 dark:text-gray-400">Loading...</p>
      </div>
    );
  }

  // ============================================================
  // MAIN UI
  // ============================================================
  return (
    <section className="min-h-screen bg-gray-50 dark:bg-gray-900 py-10">
      <div className="max-w-5xl mx-auto px-4">
        <Link
          to="/books"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white mb-6 transition-colors"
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
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Kembali ke daftar buku
        </Link>
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* IMAGE */}
            <div className="bg-gray-100 dark:bg-gray-900 p-8 flex items-center justify-center">
              <img
                src={`${bookImageStorage}/books/${book.cover_photo}`}
                alt={book.title}
                className="w-64 rounded-2xl shadow-md object-cover"
              />
            </div>

            {/* CONTENT */}
            <div className="p-8">
              <div className="flex flex-wrap gap-2 mb-4">
                {book.genre?.name && (
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                    {book.genre.name}
                  </span>
                )}
                {book.author?.name && (
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                    {book.author.name}
                  </span>
                )}
              </div>
              {/* TITLE */}
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white leading-snug">
                {book.title}
              </h1>

              {/* PRICE */}
              <div className="mt-4 flex items-center gap-3 flex-wrap">
                <h2 className="text-2xl font-bold text-indigo-600">
                  {formatRupiah(book.price)}
                </h2>

                {/* STOCK */}

                {Number(book.stock) > 0 ? (
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                    Stock tersedia ({book.stock})
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300">
                    Stock habis
                  </span>
                )}
              </div>

              {/* DESCRIPTION */}
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  Deskripsi
                </h3>

                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {book.description}
                </p>
              </div>

              {/* QUANTITY */}
              <div className="mt-8">
                <p className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                  Jumlah
                </p>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 rounded-xl border border-gray-300 dark:border-gray-600 flex items-center justify-center text-lg font-medium text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                  >
                    −
                  </button>

                  <span className="w-10 text-center text-lg font-semibold text-gray-900 dark:text-white">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) =>
                        Math.min(Number(book.stock) || 1, q + 1),
                      )
                    }
                    disabled={Number(book.stock) <= 0}
                    className="w-10 h-10 rounded-xl border border-gray-300 dark:border-gray-600 flex items-center justify-center text-lg font-medium text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 transition"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* BUTTONS */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                {/* BUY */}
                <button
                  onClick={handleBuy}
                  disabled={Number(book.stock) <= 0 || loading}
                  className="flex-1 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition disabled:opacity-50"
                >
                  {loading ? "Memproses..." : "Beli Sekarang"}
                </button>

                {/* CART */}
                {addedToCart ? (
                  <Link
                    to="/books/cart"
                    className="flex-1 px-5 py-3 rounded-xl border border-indigo-600 text-indigo-600 dark:text-indigo-400 text-center font-medium hover:bg-indigo-50 dark:hover:bg-gray-700 transition"
                  >
                    Lihat Keranjang
                  </Link>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    disabled={Number(book.stock) <= 0}
                    className="flex-1 px-5 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition disabled:opacity-50"
                  >
                    Tambah ke Keranjang
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
