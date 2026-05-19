import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { bookImageStorage } from "../../_api";
import { getSnapToken } from "../../_services/payment";

const formatRupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);

export default function Cart() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    removeAfterBuy,
    totalItems,
  } = useCart();

  const [loadingId, setLoadingId] = useState(null);

  const navigate = useNavigate();

  const token = localStorage.getItem("accessToken");

  const totalHarga = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleBuy = async (item) => {
    if (!token) {
      navigate("/login");
      return;
    }

    setLoadingId(item.id);

    try {
      const response = await getSnapToken({
        book_id: item.id,
        quantity: item.quantity,
      });

      window.snap.pay(response.snap_token, {
        onSuccess: function () {
          removeAfterBuy(item.id);

          alert(`Pembayaran "${item.title}" berhasil!`);

          navigate("/books/history");
        },

        onPending: function () {
          alert("Menunggu pembayaran");
        },

        onError: function () {
          alert("Pembayaran gagal");
        },

        onClose: function () {
          alert("Popup pembayaran ditutup");
        },
      });
    } catch (error) {
      console.error(error);

      const msg =
        error?.response?.data?.message ||
        "Terjadi kesalahan saat pembayaran.";

      alert(msg);
    } finally {
      setLoadingId(null);
    }
  };

  // =========================================================
  // EMPTY STATE
  // =========================================================
  if (cart.length === 0) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
        <div className="text-center">
          <div className="text-5xl mb-4">🛒</div>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Keranjang kosong
          </h2>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Belum ada buku yang ditambahkan.
          </p>

          <Link
            to="/books"
            className="inline-block mt-6 px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
          >
            Jelajahi Buku
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Keranjang Saya
            </h1>

            <p className="mt-1 text-gray-500 dark:text-gray-400">
              {totalItems} item di keranjang
            </p>
          </div>

          <Link
            to="/books"
            className="px-5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            + Tambah Buku
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ITEM LIST */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5"
              >
                <div className="flex gap-4">

                  {/* IMAGE */}
                  <Link to={`/books/show/${item.id}`}>
                    <img
                      src={`${bookImageStorage}/books/${item.cover_photo}`}
                      alt={item.title}
                      className="w-24 h-32 object-cover rounded-xl"
                    />
                  </Link>

                  {/* CONTENT */}
                  <div className="flex-1">

                    <Link
                      to={`/books/show/${item.id}`}
                      className="text-lg font-semibold text-gray-900 dark:text-white hover:text-indigo-600 transition"
                    >
                      {item.title}
                    </Link>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      Harga: {formatRupiah(item.price)}
                    </p>

                    {/* QUANTITY */}
                    <div className="flex items-center gap-3 mt-5">

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        className="w-9 h-9 rounded-lg border border-gray-300 dark:border-gray-600 text-lg text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition disabled:opacity-40"
                      >
                        −
                      </button>

                      <span className="text-gray-900 dark:text-white font-medium">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        disabled={item.quantity >= item.stock}
                        className="w-9 h-9 rounded-lg border border-gray-300 dark:border-gray-600 text-lg text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition disabled:opacity-40"
                      >
                        +
                      </button>

                      <span className="text-sm text-gray-400">
                        stok {item.stock}
                      </span>
                    </div>

                    {/* ACTION */}
                    <div className="flex items-center justify-between mt-6 flex-wrap gap-3">

                      <h3 className="text-xl font-bold text-indigo-600">
                        {formatRupiah(item.price * item.quantity)}
                      </h3>

                      <div className="flex gap-2">

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="px-4 py-2 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 transition"
                        >
                          Hapus
                        </button>

                        <button
                          onClick={() => handleBuy(item)}
                          disabled={loadingId === item.id}
                          className="px-5 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition disabled:opacity-50"
                        >
                          {loadingId === item.id
                            ? "Memproses..."
                            : "Beli"}
                        </button>

                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div>
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 sticky top-24">

              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Ringkasan
              </h2>

              <div className="mt-5 space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-gray-600 dark:text-gray-300 truncate max-w-[150px]">
                      {item.title} × {item.quantity}
                    </span>

                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatRupiah(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 mt-5 pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-300">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-indigo-600">
                    {formatRupiah(totalHarga)}
                  </span>
                </div>

                <p className="mt-3 text-sm text-gray-400">
                  Pembelian dilakukan per item menggunakan tombol beli.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}