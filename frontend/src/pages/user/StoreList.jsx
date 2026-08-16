import { useEffect, useMemo, useState } from "react";
import axiosInstance from "../../api/axiosInstance";

export default function StoreList() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [ratingStore, setRatingStore] = useState(null);
  const [selectedRating, setSelectedRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");
  const [ratingError, setRatingError] = useState("");

  // Fetch stores
  useEffect(() => {
    const fetchStores = async () => {
      try {
        const response = await axiosInstance.get("/stores");
        setStores(response.data);
      } catch (err) {
        console.error("Failed to load stores:", err);
        setError("Unable to load stores.");
      } finally {
        setLoading(false);
      }
    };

    fetchStores();
  }, []);

  // Search + sorting
  const filteredStores = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    const result = stores.filter((store) => {
      return (
        store.name?.toLowerCase().includes(searchText) ||
        store.address?.toLowerCase().includes(searchText)
      );
    });

    result.sort((a, b) => {
      if (sort === "rating") {
        return (
          (Number(b.overallRating) || 0) -
          (Number(a.overallRating) || 0)
        );
      }

      if (sort === "myRating") {
        return (
          (Number(b.userRating) || 0) -
          (Number(a.userRating) || 0)
        );
      }

      return String(a.name || "").localeCompare(
        String(b.name || "")
      );
    });

    return result;
  }, [stores, search, sort]);

  // Open rating modal
  const openRatingModal = (store) => {
    setRatingStore(store);
    setSelectedRating(store.userRating || 0);
    setRatingError("");
    setSuccessMessage("");
  };

  // Close rating modal
  const closeRatingModal = () => {
    if (submitting) return;

    setRatingStore(null);
    setSelectedRating(0);
    setRatingError("");
  };

  // Submit / modify rating
  const handleRatingSubmit = async () => {
    if (!ratingStore) return;

    if (selectedRating < 1 || selectedRating > 5) {
      setRatingError("Please select a rating from 1 to 5.");
      return;
    }

    setSubmitting(true);
    setRatingError("");
    setSuccessMessage("");

    try {
      await axiosInstance.post(
        `/stores/${ratingStore.id}/ratings`,
        {
          rating: selectedRating,
        }
      );

      // Refresh store list so overall + personal rating are updated
      const response = await axiosInstance.get("/stores");
      setStores(response.data);

      setSuccessMessage(
        ratingStore.userRating
          ? "Your rating has been updated."
          : "Your rating has been submitted."
      );

      setTimeout(() => {
        setRatingStore(null);
        setSelectedRating(0);
        setSuccessMessage("");
      }, 900);
    } catch (err) {
      console.error("Failed to save rating:", err);

      setRatingError(
        err.response?.data?.message ||
          "Unable to save your rating."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Render stars
  const renderStars = (value, interactive = false) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? "button" : undefined}
            onClick={
              interactive
                ? () => setSelectedRating(star)
                : undefined
            }
            disabled={!interactive || submitting}
            className={`text-xl transition ${
              star <= value
                ? "text-amber-500"
                : "text-slate-300"
            } ${
              interactive
                ? "hover:scale-110 cursor-pointer"
                : "cursor-default"
            }`}
            aria-label={
              interactive
                ? `Rate ${star} out of 5`
                : undefined
            }
          >
            ★
          </button>
        ))}
      </div>
    );
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-medium text-amber-600 uppercase tracking-wide">
            Discover
          </p>

          <h1 className="text-3xl font-semibold text-ink-950 mt-1">
            Stores
          </h1>

          <p className="text-ink-500 mt-2">
            Discover stores, see what others think, and share your
            experience.
          </p>
        </div>

        {/* Success */}
        {successMessage && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-green-700">
            {successMessage}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {/* Search + Sort */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mb-7">
          <div className="flex flex-col md:flex-row gap-4">

            {/* Search */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-ink-700 mb-2">
                Search stores
              </label>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by store name or address..."
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
              />
            </div>

            {/* Sort */}
            <div className="w-full md:w-56">
              <label className="block text-sm font-medium text-ink-700 mb-2">
                Sort by
              </label>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 bg-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
              >
                <option value="name">Store name</option>
                <option value="rating">Highest rating</option>
                <option value="myRating">My rating</option>
              </select>
            </div>

          </div>
        </div>

        {/* Store count */}
        {!loading && (
          <div className="mb-4">
            <p className="text-sm text-ink-500">
              {filteredStores.length} store
              {filteredStores.length === 1 ? "" : "s"} found
            </p>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="bg-white border border-slate-200 rounded-2xl px-6 py-16 text-center">
            <p className="text-ink-500">
              Loading stores...
            </p>
          </div>
        ) : filteredStores.length === 0 ? (

          /* Empty */
          <div className="bg-white border border-slate-200 rounded-2xl px-6 py-16 text-center">
            <div className="text-4xl mb-3">
              🏪
            </div>

            <h2 className="text-lg font-semibold text-ink-950">
              No stores found
            </h2>

            <p className="text-sm text-ink-500 mt-1">
              Try searching with a different name or address.
            </p>
          </div>

        ) : (

          /* Store cards */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            {filteredStores.map((store) => (
              <div
                key={store.id}
                className="group bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition"
              >

                {/* Store heading */}
                <div className="flex items-start justify-between gap-4">

                  <div>
                    <h2 className="text-lg font-semibold text-ink-950">
                      {store.name}
                    </h2>

                    <p className="text-sm text-ink-500 mt-1">
                      {store.address || "Address unavailable"}
                    </p>
                  </div>

                  <div className="rounded-xl bg-amber-50 px-3 py-2">
                    <span className="text-lg text-amber-500">
                      ★
                    </span>
                  </div>

                </div>

                {/* Overall rating */}
                <div className="mt-6">
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
                    Overall rating
                  </p>

                  <div className="flex items-center gap-3 mt-2">
                    {renderStars(
                      Math.round(
                        Number(store.overallRating) || 0
                      )
                    )}

                    <span className="text-sm font-semibold text-ink-950">
                      {store.overallRating ?? "—"}
                    </span>
                  </div>
                </div>

                {/* User rating */}
                <div className="mt-5 pt-5 border-t border-slate-100">
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
                    Your rating
                  </p>

                  {store.userRating ? (
                    <div className="flex items-center justify-between mt-2">
                      {renderStars(store.userRating)}

                      <button
                        type="button"
                        onClick={() => openRatingModal(store)}
                        className="text-sm font-medium text-amber-600 hover:text-amber-700"
                      >
                        Edit
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm text-ink-500">
                        You haven't rated this store yet.
                      </span>

                      <button
                        type="button"
                        onClick={() => openRatingModal(store)}
                        className="shrink-0 ml-3 rounded-xl bg-ink-950 px-4 py-2 text-sm font-semibold text-white hover:bg-ink-800 transition"
                      >
                        Rate
                      </button>
                    </div>
                  )}
                </div>

              </div>
            ))}

          </div>
        )}
      </div>

      {/* Rating modal */}
      {ratingStore && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          onClick={closeRatingModal}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal header */}
            <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">

              <div>
                <p className="text-sm font-medium uppercase tracking-wide text-amber-600">
                  {ratingStore.userRating
                    ? "Update rating"
                    : "Rate store"}
                </p>

                <h2 className="text-xl font-semibold text-ink-950 mt-1">
                  {ratingStore.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeRatingModal}
                disabled={submitting}
                className="text-2xl leading-none text-ink-400 hover:text-ink-700 disabled:opacity-50"
              >
                ×
              </button>

            </div>

            {/* Rating */}
            <div className="px-6 py-8 text-center">

              <p className="text-sm text-ink-500">
                How would you rate your experience?
              </p>

              <div className="flex justify-center mt-5">
                {renderStars(selectedRating, true)}
              </div>

              <p className="mt-3 text-sm font-medium text-ink-700">
                {selectedRating === 0
                  ? "Select a rating"
                  : `${selectedRating} out of 5`}
              </p>

              {ratingError && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {ratingError}
                </div>
              )}

            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-4">

              <button
                type="button"
                onClick={closeRatingModal}
                disabled={submitting}
                className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-ink-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleRatingSubmit}
                disabled={submitting || selectedRating === 0}
                className="rounded-xl bg-ink-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-800 disabled:opacity-50"
              >
                {submitting
                  ? "Saving..."
                  : ratingStore.userRating
                  ? "Update rating"
                  : "Submit rating"}
              </button>

            </div>

          </div>
        </div>
      )}
    </>
  );
}