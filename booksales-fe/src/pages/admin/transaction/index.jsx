import { useEffect, useState } from "react";
import { getTransactions } from "../../../_services/transactions";
import { bookImageStorage } from "../../../_api";

export default function AdminTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const transactionsData = await getTransactions();
        setTransactions(transactionsData);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);
  };

  // STATUS BADGE
  const getStatusStyle = (status) => {
    switch (status) {
      case "paid":
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";

      case "pending":
        return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";

      case "failed":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";

      case "cancelled":
        return "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300";

      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300";
    }
  };

  const filtered = transactions.filter((transaction) =>
    transaction.book?.title
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Transactions
          </h1>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {transactions.length} transaksi ditemukan
          </p>
        </div>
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

      {/* TABLE CARD */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">

        <div className="overflow-x-auto">
          <table className="w-full text-sm">

            {/* TABLE HEAD */}
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                <th className="px-5 py-3 text-left font-medium">
                  Buku
                </th>

                <th className="px-5 py-3 text-left font-medium">
                  Customer
                </th>

                <th className="px-5 py-3 text-left font-medium">
                  Order
                </th>

                <th className="px-5 py-3 text-left font-medium">
                  Status
                </th>

                <th className="px-5 py-3 text-left font-medium">
                  Qty
                </th>

                <th className="px-5 py-3 text-left font-medium">
                  Total
                </th>
              </tr>
            </thead>

            {/* TABLE BODY */}
            <tbody className="divide-y divide-gray-50 dark:divide-gray-700">

              {filtered.length > 0 ? (
                filtered.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >

                    {/* BOOK */}
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">

                        <img
                          src={`${bookImageStorage}/books/${transaction.book?.cover_photo}`}
                          alt={transaction.book?.title}
                          className="w-10 h-14 object-cover rounded-md border border-gray-200 dark:border-gray-700 flex-shrink-0"
                          onError={(e) => {
                            e.target.style.display = "none";
                          }}
                        />

                        <div>
                          <p className="font-medium text-gray-900 dark:text-white line-clamp-1">
                            {transaction.book?.title}
                          </p>

                          <p className="text-xs text-gray-400">
                            #{transaction.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* CUSTOMER */}
                    <td className="px-5 py-3 text-gray-600 dark:text-gray-300">
                      {transaction.user?.name}
                    </td>

                    {/* ORDER */}
                    <td className="px-5 py-3">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                        {transaction.order_number}
                      </span>
                    </td>

                    {/* STATUS */}
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium capitalize ${getStatusStyle(
                          transaction.status
                        )}`}
                      >
                        {transaction.status}
                      </span>
                    </td>

                    {/* QUANTITY */}
                    <td className="px-5 py-3">
                      <span className="inline-block text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full">
                        {transaction.quantity} item
                      </span>
                    </td>

                    {/* TOTAL */}
                    <td className="px-5 py-3 font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                      {formatRupiah(transaction.total_amount)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-gray-400 dark:text-gray-500"
                  >
                    {search
                      ? `Tidak ada hasil untuk "${search}"`
                      : "Belum ada transaksi."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* FOOTER */}
        <div className="border-t border-gray-100 dark:border-gray-700 px-5 py-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Total Transactions:{" "}
            <span className="font-semibold text-gray-900 dark:text-white">
              {filtered.length}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}