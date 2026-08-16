import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await axiosInstance.get("/admin/dashboard");
        setStats(response.data);
      } catch (err) {
        console.error("Failed to load dashboard:", err);
        setError("Unable to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-medium text-amber-600 uppercase tracking-wide">
          Overview
        </p>

        <h1 className="text-3xl font-semibold text-ink-950 mt-1">
          Admin dashboard
        </h1>

        <p className="text-ink-500 mt-2">
          Monitor users, stores and ratings across Roxiler.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        {/* Users */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-ink-500">
              Total Users
            </span>

            <span className="text-2xl">
              👥
            </span>
          </div>

          <p className="mt-4 text-4xl font-semibold text-ink-950">
            {loading ? "—" : stats.totalUsers}
          </p>

          <p className="mt-2 text-sm text-ink-500">
            Registered users
          </p>
        </div>

        {/* Stores */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-ink-500">
              Total Stores
            </span>

            <span className="text-2xl">
              🏪
            </span>
          </div>

          <p className="mt-4 text-4xl font-semibold text-ink-950">
            {loading ? "—" : stats.totalStores}
          </p>

          <p className="mt-2 text-sm text-ink-500">
            Stores registered
          </p>
        </div>

        {/* Ratings */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-ink-500">
              Total Ratings
            </span>

            <span className="text-2xl">
              ⭐
            </span>
          </div>

          <p className="mt-4 text-4xl font-semibold text-ink-950">
            {loading ? "—" : stats.totalRatings}
          </p>

          <p className="mt-2 text-sm text-ink-500">
            Ratings submitted
          </p>
        </div>
      </div>

      {/* Management */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Users */}
        <button
          type="button"
          onClick={() => navigate("/admin/users")}
          className="group text-left rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-amber-300 hover:shadow-md transition"
        >
          <div className="flex items-start justify-between">

            <div>
              <h2 className="text-lg font-semibold text-ink-950">
                User management
              </h2>

              <p className="mt-2 text-sm text-ink-500">
                View, search, sort and manage platform users.
              </p>
            </div>

            <span className="text-xl text-ink-400 group-hover:text-amber-600 transition">
              →
            </span>
          </div>

          <p className="mt-5 text-sm font-medium text-amber-600">
            View users →
          </p>
        </button>

        {/* Stores */}
        <button
          type="button"
          onClick={() => navigate("/admin/stores")}
          className="group text-left rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-amber-300 hover:shadow-md transition"
        >
          <div className="flex items-start justify-between">

            <div>
              <h2 className="text-lg font-semibold text-ink-950">
                Store management
              </h2>

              <p className="mt-2 text-sm text-ink-500">
                View, search, sort and manage registered stores.
              </p>
            </div>

            <span className="text-xl text-ink-400 group-hover:text-amber-600 transition">
              →
            </span>
          </div>

          <p className="mt-5 text-sm font-medium text-amber-600">
            View stores →
          </p>
        </button>

      </div>
    </div>
  );
}