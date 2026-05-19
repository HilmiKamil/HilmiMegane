import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { bookImageStorage } from "../../../_api";
import { getMyTransaction } from "../../../_services/transactions";

export default function HistoryTransaction() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getMyTransaction();
        setTransactions(data ?? []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const formatRupiah = (amount) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);

  const formatDate = (dateString) =>
    new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(dateString));

  return (
    <section className="bg-gray-50 dark:bg-gray-900 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Riwayat Transaksi
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Daftar semua pembelian buku yang pernah kamu lakukan.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <svg
              className="animate-spin h-8 w-8 text-indigo-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8z"
              />
            </svg>
          </div>
        )}

        {/* Empty State */}
        {!loading && transactions.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <svg
              className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
              Belum ada transaksi
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 mb-6">
              Yuk mulai beli buku favoritmu!
            </p>
            <Link
              to="/books"
              className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-300"
            >
              Jelajahi Buku
            </Link>
          </div>
        )}

        {/* Transaction List */}
        {!loading && transactions.length > 0 && (
          <div className="space-y-4">
            {transactions.map((trx) => (
              <div
                key={trx.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5"
              >
                {/* Order Header */}
                <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                  <div>
                    <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-0.5">
                      Order Number
                    </p>
                    <p className="font-mono text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      {trx.order_number}
                    </p>
                  </div>
                  <div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium
                        ${
                          trx.status === "paid"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                            : trx.status === "pending"
                            ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300"
                            : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                        }`}
                    >
                      {trx.status}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-0.5">
                      Tanggal
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {formatDate(trx.created_at)}
                    </p>
                  </div>
                </div>

                <hr className="border-gray-100 dark:border-gray-700 mb-4" />

                {/* Book Info */}
                {trx.book ? (
                  <div className="flex items-center gap-4">
                    <img
                      src={`${bookImageStorage}/books/${trx.book.cover_photo}`}
                      alt={trx.book.title}
                      className="w-14 h-20 object-cover rounded-md border border-gray-200 dark:border-gray-600 flex-shrink-0"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/books/show/${trx.book.id}`}
                        className="text-base font-semibold text-gray-900 dark:text-white hover:underline truncate block"
                      >
                        {trx.book.title}
                      </Link>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                        Harga satuan: {formatRupiah(trx.book.price)}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs text-gray-400 dark:text-gray-500 mb-0.5">
                        Total
                      </p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {formatRupiah(trx.total_amount)}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-400 italic">
                    Data buku tidak tersedia
                  </p>
                )}

                {/* Footer */}
                <div className="mt-4 flex justify-end">
                  <Link
                    to={`/books/show/${trx.book?.id}`}
                    className="text-sm text-indigo-600 hover:underline dark:text-indigo-400 font-medium"
                  >
                    Beli lagi →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
