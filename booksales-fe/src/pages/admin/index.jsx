import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBooks } from "../../_services/books";
import { getAuthors } from "../../_services/authors";
import { getGenres } from "../../_services/genres";
import { getUsers } from "../../_services/users";
import { getTransactions } from "../../_services/transactions";

// ─── Format ──────────────────────────────────────────────────
const formatRupiah = (n) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    notation: "compact",
    compactDisplay: "short",
  }).format(n);

const formatDate = (d) =>
  new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(d));

// ─── Status Badge ─────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const map = {
    paid:      "bg-emerald-100 text-emerald-700",
    pending:   "bg-amber-100 text-amber-700",
    failed:    "bg-red-100 text-red-600",
    cancelled: "bg-gray-100 text-gray-500",
  };
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${map[status] ?? "bg-gray-100 text-gray-500"}`}>
      {status ?? "—"}
    </span>
  );
};

// ─── Stat Card ────────────────────────────────────────────────
const StatCard = ({ label, value, icon, color, to, loading }) => (
  <Link to={to} className="group block">
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-700 transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
          {icon}
        </div>
        <svg className="w-4 h-4 text-gray-300 group-hover:text-indigo-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
      {loading ? (
        <div className="h-7 w-16 bg-gray-100 dark:bg-gray-700 rounded animate-pulse mb-1" />
      ) : (
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      )}
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
    </div>
  </Link>
);

// ─── Main ─────────────────────────────────────────────────────
export default function Dashboard() {
  const [books,        setBooks]        = useState([]);
  const [authors,      setAuthors]      = useState([]);
  const [genres,       setGenres]       = useState([]);
  const [users,        setUsers]        = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading,      setLoading]      = useState(true);

  const userInfo = JSON.parse(localStorage.getItem("userInfo") ?? "{}");

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [b, a, g, u, t] = await Promise.all([
          getBooks(),
          getAuthors(),
          getGenres(),
          getUsers(),
          getTransactions(),
        ]);
        setBooks(b);
        setAuthors(a);
        setGenres(g);
        setUsers(u);
        setTransactions(t);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // ── Computed stats ──
  const revenue     = transactions.filter((t) => t.status === "paid").reduce((s, t) => s + Number(t.total_amount), 0);
  const paidCount   = transactions.filter((t) => t.status === "paid").length;
  const pendingCount = transactions.filter((t) => t.status === "pending").length;
  const recentTrx   = [...transactions].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 6);
  const lowStock    = books.filter((b) => Number(b.stock) <= 5).slice(0, 5);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 11) return "Selamat pagi";
    if (h < 15) return "Selamat siang";
    if (h < 18) return "Selamat sore";
    return "Selamat malam";
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">

      {/* ── Greeting ── */}
      <div className="mb-7">
        <p className="text-sm text-gray-500 dark:text-gray-400">{greeting()},</p>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mt-0.5">
          {userInfo?.name ?? "Admin"} 👋
        </h1>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
          {new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date())}
        </p>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Buku" value={books.length} to="/admin/books" loading={loading}
          color="bg-indigo-50 dark:bg-indigo-900/20"
          icon={<svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>}
        />
        <StatCard label="Total Customer" value={users.length} to="/admin/users" loading={loading}
          color="bg-sky-50 dark:bg-sky-900/20"
          icon={<svg className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>}
        />
        <StatCard label="Transaksi Sukses" value={paidCount} to="/admin/transactions" loading={loading}
          color="bg-emerald-50 dark:bg-emerald-900/20"
          icon={<svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
        />
        <StatCard label="Total Revenue" value={formatRupiah(revenue)} to="/admin/transactions" loading={loading}
          color="bg-amber-50 dark:bg-amber-900/20"
          icon={<svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
        />
      </div>

      {/* ── Secondary Stats ── */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Author",  value: authors.length, to: "/admin/authors" },
          { label: "Genre",   value: genres.length,  to: "/admin/genres" },
          { label: "Pending", value: pendingCount,    to: "/admin/transactions" },
        ].map((s) => (
          <Link key={s.label} to={s.to}
            className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between hover:border-indigo-200 dark:hover:border-indigo-700 transition-colors group">
            <span className="text-sm text-gray-500 dark:text-gray-400">{s.label}</span>
            {loading
              ? <div className="h-5 w-8 bg-gray-100 dark:bg-gray-700 rounded animate-pulse" />
              : <span className={`text-lg font-bold ${s.label === "Pending" && s.value > 0 ? "text-amber-600" : "text-gray-900 dark:text-white"}`}>{s.value}</span>
            }
          </Link>
        ))}
      </div>

      {/* ── Two Columns ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Recent Transactions */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-700">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Transaksi Terbaru</h2>
            <Link to="/admin/transactions" className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">
              Lihat semua →
            </Link>
          </div>
          <div className="divide-y divide-gray-50 dark:divide-gray-700">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 px-5 py-3">
                  <div className="h-4 w-32 bg-gray-100 dark:bg-gray-700 rounded animate-pulse" />
                  <div className="h-4 w-20 bg-gray-100 dark:bg-gray-700 rounded animate-pulse ml-auto" />
                </div>
              ))
            ) : recentTrx.length > 0 ? (
              recentTrx.map((trx) => (
                <div key={trx.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-mono font-medium text-indigo-600 dark:text-indigo-400 truncate">
                      {trx.order_number}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{formatDate(trx.created_at)}</p>
                  </div>
                  <StatusBadge status={trx.status} />
                  <p className="text-sm font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                    {formatRupiah(trx.total_amount)}
                  </p>
                </div>
              ))
            ) : (
              <p className="px-5 py-8 text-sm text-center text-gray-400">Belum ada transaksi.</p>
            )}
          </div>
        </div>

        {/* Low Stock */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-700">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Stok Menipis</h2>
            <Link to="/admin/books" className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">
              Kelola →
            </Link>
          </div>
          <div className="divide-y divide-gray-50 dark:divide-gray-700">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 px-5 py-3">
                  <div className="h-4 w-28 bg-gray-100 dark:bg-gray-700 rounded animate-pulse" />
                  <div className="h-4 w-8 bg-gray-100 dark:bg-gray-700 rounded animate-pulse ml-auto" />
                </div>
              ))
            ) : lowStock.length > 0 ? (
              lowStock.map((book) => (
                <div key={book.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors">
                  <p className="text-sm text-gray-700 dark:text-gray-300 flex-1 truncate">{book.title}</p>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    Number(book.stock) === 0
                      ? "bg-red-100 text-red-600"
                      : "bg-orange-100 text-orange-600"
                  }`}>
                    {Number(book.stock) === 0 ? "Habis" : `${book.stock} sisa`}
                  </span>
                </div>
              ))
            ) : (
              <p className="px-5 py-8 text-sm text-center text-gray-400">Semua stok aman ✓</p>
            )}
          </div>
        </div>

      </div>

      {/* ── Quick Actions ── */}
      <div className="mt-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Aksi Cepat</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { to: "/admin/books/create",   label: "+ Tambah Buku",   cls: "bg-indigo-600 hover:bg-indigo-700 text-white" },
            { to: "/admin/authors/create", label: "+ Tambah Author", cls: "bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-700 dark:text-white border border-gray-200 dark:border-gray-600" },
            { to: "/admin/genres/create",  label: "+ Tambah Genre",  cls: "bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-700 dark:text-white border border-gray-200 dark:border-gray-600" },
            { to: "/admin/transactions",   label: "Lihat Transaksi", cls: "bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-700 dark:text-white border border-gray-200 dark:border-gray-600" },
          ].map((a) => (
            <Link key={a.to} to={a.to}
              className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors ${a.cls}`}>
              {a.label}
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}
