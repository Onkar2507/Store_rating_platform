import { useEffect, useMemo, useState } from "react";
import axiosInstance from "../../api/axiosInstance";

export default function Stores() {
  const [stores, setStores] = useState([]);
  const [owners, setOwners] = useState([]);

  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "name",
    direction: "asc",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showAddStore, setShowAddStore] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");
  const [createSuccess, setCreateSuccess] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    ownerId: "",
  });

  // Fetch stores + store owners
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [storesResponse, ownersResponse] = await Promise.all([
          axiosInstance.get("/admin/stores"),
          axiosInstance.get("/admin/users?role=store_owner"),
        ]);

        setStores(storesResponse.data);
        setOwners(ownersResponse.data);
      } catch (err) {
        console.error("Failed to load stores:", err);
        setError("Unable to load store information.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Sorting
  const handleSort = (key) => {
    setSortConfig((current) => ({
      key,
      direction:
        current.key === key && current.direction === "asc"
          ? "desc"
          : "asc",
    }));
  };

  // Search + sort
  const filteredStores = useMemo(() => {
    const result = stores.filter((store) => {
      const searchText = search.toLowerCase();

      return (
        store.name?.toLowerCase().includes(searchText) ||
        store.email?.toLowerCase().includes(searchText) ||
        store.address?.toLowerCase().includes(searchText)
      );
    });

    result.sort((a, b) => {
      let first = a[sortConfig.key] ?? "";
      let second = b[sortConfig.key] ?? "";

      // Numeric sorting for ratings
      if (sortConfig.key === "rating") {
        first = Number(first) || 0;
        second = Number(second) || 0;

        return sortConfig.direction === "asc"
          ? first - second
          : second - first;
      }

      first = String(first).toLowerCase();
      second = String(second).toLowerCase();

      const comparison = first.localeCompare(second);

      return sortConfig.direction === "asc"
        ? comparison
        : -comparison;
    });

    return result;
  }, [stores, search, sortConfig]);

  const sortArrow = (key) => {
    if (sortConfig.key !== key) return "↕";
    return sortConfig.direction === "asc" ? "↑" : "↓";
  };

  // Form change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Create store
  const handleCreateStore = async (e) => {
    e.preventDefault();

    setCreating(true);
    setCreateError("");
    setCreateSuccess("");

    try {
      const response = await axiosInstance.post("/admin/stores", {
        name: form.name,
        email: form.email,
        address: form.address,
        ownerId: Number(form.ownerId),
      });

      setCreateSuccess(response.data.message || "Store created successfully.");

      // Refresh stores
      const storesResponse = await axiosInstance.get("/admin/stores");
      setStores(storesResponse.data);

      setForm({
        name: "",
        email: "",
        address: "",
        ownerId: "",
      });
    } catch (err) {
      console.error("Failed to create store:", err);

      setCreateError(
        err.response?.data?.message || "Unable to create store."
      );
    } finally {
      setCreating(false);
    }
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">

          <div>
            <p className="text-sm font-medium text-amber-600 uppercase tracking-wide">
              Administration
            </p>

            <h1 className="text-3xl font-semibold text-ink-950 mt-1">
              Stores
            </h1>

            <p className="text-ink-500 mt-2">
              View, search and manage registered stores.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowAddStore(true);
              setCreateError("");
              setCreateSuccess("");
            }}
            className="rounded-xl bg-ink-950 px-5 py-3 text-sm font-semibold text-white hover:bg-ink-800 transition"
          >
            + Add store
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {/* Search */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mb-6">
          <label className="block text-sm font-medium text-ink-700 mb-2">
            Search stores
          </label>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by store name, email or address..."
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
          />
        </div>

        {/* Table */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

          <div className="px-6 py-5 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-ink-950">
              All stores
            </h2>

            <p className="text-sm text-ink-500 mt-1">
              {loading
                ? "Loading stores..."
                : `${filteredStores.length} store${
                    filteredStores.length === 1 ? "" : "s"
                  }`}
            </p>
          </div>

          {loading ? (
            <div className="px-6 py-12 text-center text-ink-500">
              Loading stores...
            </div>
          ) : filteredStores.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-lg font-medium text-ink-950">
                No stores found
              </p>

              <p className="text-sm text-ink-500 mt-1">
                Try changing your search.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">

                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>

                    <th
                      onClick={() => handleSort("name")}
                      className="px-6 py-4 text-sm font-semibold text-ink-700 cursor-pointer whitespace-nowrap"
                    >
                      Name {sortArrow("name")}
                    </th>

                    <th
                      onClick={() => handleSort("email")}
                      className="px-6 py-4 text-sm font-semibold text-ink-700 cursor-pointer whitespace-nowrap"
                    >
                      Email {sortArrow("email")}
                    </th>

                    <th
                      onClick={() => handleSort("address")}
                      className="px-6 py-4 text-sm font-semibold text-ink-700 cursor-pointer whitespace-nowrap"
                    >
                      Address {sortArrow("address")}
                    </th>

                    <th
                      onClick={() => handleSort("rating")}
                      className="px-6 py-4 text-sm font-semibold text-ink-700 cursor-pointer whitespace-nowrap"
                    >
                      Rating {sortArrow("rating")}
                    </th>

                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredStores.map((store) => (
                    <tr
                      key={store.id}
                      className="hover:bg-slate-50 transition"
                    >

                      <td className="px-6 py-4">
                        <p className="font-medium text-ink-950">
                          {store.name}
                        </p>
                      </td>

                      <td className="px-6 py-4 text-sm text-ink-600">
                        {store.email || "—"}
                      </td>

                      <td className="px-6 py-4 text-sm text-ink-600">
                        {store.address || "—"}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">

                          <span className="text-amber-500">
                            ★
                          </span>

                          <span className="font-medium text-ink-950">
                            {store.rating ?? "—"}
                          </span>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </div>
      </div>

      {/* ADD STORE MODAL */}
      {showAddStore && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          onClick={() => setShowAddStore(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">

              <div>
                <p className="text-sm font-medium uppercase tracking-wide text-amber-600">
                  Store management
                </p>

                <h2 className="text-xl font-semibold text-ink-950 mt-1">
                  Add store
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowAddStore(false)}
                className="text-2xl leading-none text-ink-400 hover:text-ink-700"
              >
                ×
              </button>

            </div>

            {/* Form */}
            <form onSubmit={handleCreateStore}>

              <div className="space-y-4 px-6 py-6">

                {createError && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {createError}
                  </div>
                )}

                {createSuccess && (
                  <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    {createSuccess}
                  </div>
                )}

                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-2">
                    Store name
                  </label>

                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Roxiler Technologies Store"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-2">
                    Store email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="store@roxiler.com"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-2">
                    Address
                  </label>

                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    rows="3"
                    maxLength="400"
                    placeholder="Pune, Maharashtra, India"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none resize-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>

                {/* Owner */}
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-2">
                    Store owner
                  </label>

                  <select
                    name="ownerId"
                    value={form.ownerId}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 bg-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  >
                    <option value="">
                      Select a store owner
                    </option>

                    {owners.map((owner) => (
                      <option key={owner.id} value={owner.id}>
                        {owner.name} — {owner.email}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Footer */}
              <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-4">

                <button
                  type="button"
                  onClick={() => setShowAddStore(false)}
                  className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-ink-700 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={creating}
                  className="rounded-xl bg-ink-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-800 disabled:opacity-50"
                >
                  {creating ? "Creating..." : "Create store"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}