import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createAuthor } from "../../../_services/authors";

export default function AuthorCreate() {
  const [formData, setformData] = useState({
    name: "",
    photo: null,
    bio: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "photo") {
      setformData({
        ...formData,
        photo: files[0],
      });
    } else {
      setformData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = new FormData();

      for (const key in formData) {
        payload.append(key, formData[key]);
      }

      await createAuthor(payload);

      navigate("/admin/authors");
    } catch (error) {
      console.log(error);
      alert("Error Creating Author");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-3xl mx-auto">

        {/* HEADER */}
        <div className="flex items-center gap-3 mb-6">
          <Link
            to="/admin/authors"
            className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-white dark:hover:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition"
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
          </Link>

          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              Tambah Author
            </h1>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              Isi semua field yang diperlukan
            </p>
          </div>
        </div>

        {/* FORM CARD */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* NAME */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                Nama Author
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Masukkan nama author"
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            {/* PHOTO */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                Photo
              </label>

              <input
                type="file"
                name="photo"
                accept="image/*"
                onChange={handleChange}
                className="w-full rounded-xl border border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-4 py-3 text-sm text-gray-700 dark:text-gray-300"
                required
              />
            </div>

            {/* BIO */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                Bio
              </label>

              <textarea
                name="bio"
                rows="6"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tulis bio author..."
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* BUTTON */}
            <div className="flex items-center gap-3 pt-2">

              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition"
              >
                Simpan Author
              </button>

              <button
                type="reset"
                className="px-5 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                Reset
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}