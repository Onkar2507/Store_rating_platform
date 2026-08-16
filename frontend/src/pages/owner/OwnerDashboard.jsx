import { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";

export default function OwnerDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await axiosInstance.get("/owner/dashboard");
        setDashboard(response.data);
      } catch (err) {
        console.error("Failed to load owner dashboard:", err);
        setError(
          err.response?.data?.message ||
            "Unable to load your store dashboard."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <p className="text-ink-500">
            Loading your store...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-medium text-amber-600 uppercase tracking-wide">
          Store owner
        </p>

        <h1 className="text-3xl font-semibold text-ink-950 mt-1">
          Your store
        </h1>

        <p className="text-ink-500 mt-2">
          Monitor your store's ratings and customer feedback.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </div>
      )}

      {!error && dashboard && (
        <>
          {/* Store overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

            {/* Store */}
            <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-ink-500">
                Your store
              </p>

              <h2 className="text-2xl font-semibold text-ink-950 mt-2">
                {dashboard.store?.name}
              </h2>

              <p className="text-sm text-ink-500 mt-2">
                {dashboard.store?.address || "Address unavailable"}
              </p>
            </div>

            {/* Average rating */}
            <div className="rounded-2xl border border-amber-100 bg-amber-50 p-6 shadow-sm">

              <p className="text-sm font-medium text-amber-800">
                Average rating
              </p>

              <div className="flex items-center gap-3 mt-3">

                <span className="text-4xl font-semibold text-ink-950">
                  {dashboard.averageRating ?? "—"}
                </span>

                <span className="text-2xl text-amber-500">
                  ★
                </span>

              </div>

              <p className="text-sm text-ink-500 mt-2">
                {dashboard.ratingCount ?? 0} rating
                {dashboard.ratingCount === 1 ? "" : "s"}
              </p>

            </div>
          </div>

          {/* Raters */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">

            <div className="px-6 py-5 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-ink-950">
                Customer ratings
              </h2>

              <p className="text-sm text-ink-500 mt-1">
                Users who have submitted ratings for your store.
              </p>
            </div>

            {dashboard.raters?.length === 0 ? (
              <div className="px-6 py-14 text-center">
                <div className="text-4xl mb-3">
                  ⭐
                </div>

                <p className="font-medium text-ink-950">
                  No ratings yet
                </p>

                <p className="text-sm text-ink-500 mt-1">
                  Customer ratings will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">

                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>

                      <th className="px-6 py-4 text-sm font-semibold text-ink-700">
                        Name
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-ink-700">
                        Email
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-ink-700">
                        Rating
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold text-ink-700">
                        Updated
                      </th>

                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">

                    {dashboard.raters.map((rater) => (
                      <tr
                        key={`${rater.userId}-${rater.updated_at}`}
                        className="hover:bg-slate-50 transition"
                      >

                        <td className="px-6 py-4">
                          <p className="font-medium text-ink-950">
                            {rater.name}
                          </p>
                        </td>

                        <td className="px-6 py-4 text-sm text-ink-600">
                          {rater.email}
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">

                            <span className="text-amber-500">
                              ★
                            </span>

                            <span className="font-semibold text-ink-950">
                              {rater.rating}
                            </span>

                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-ink-500">
                          {rater.updated_at
                            ? new Date(
                                rater.updated_at
                              ).toLocaleDateString()
                            : "—"}
                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>
              </div>
            )}

          </div>
        </>
      )}
    </div>
  );
}