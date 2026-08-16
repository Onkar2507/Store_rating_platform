import { useEffect, useMemo, useState } from "react";
import axiosInstance from "../../api/axiosInstance";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");

  const [sortConfig, setSortConfig] = useState({
    key: "name",
    direction: "asc",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Details
  const [selectedUser, setSelectedUser] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");

  // Add user
  const [showAddUser, setShowAddUser] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");
  const [createSuccess, setCreateSuccess] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "normal_user",
  });

  // Fetch users
  const fetchUsers = async () => {
    try {
      const response = await axiosInstance.get("/admin/users");
      setUsers(response.data);
    } catch (err) {
      console.error("Failed to load users:", err);
      setError("Unable to load users.");
    }
  };

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await fetchUsers();
      setLoading(false);
    };

    load();
  }, []);

  // Sort
  const handleSort = (key) => {
    setSortConfig((current) => ({
      key,
      direction:
        current.key === key && current.direction === "asc"
          ? "desc"
          : "asc",
    }));
  };

  // User details
  const handleViewUser = async (userId) => {
    setDetailsLoading(true);
    setDetailsError("");
    setSelectedUser(null);

    try {
      const response = await axiosInstance.get(`/admin/users/${userId}`);
      setSelectedUser(response.data);
    } catch (err) {
      console.error("Failed to load user details:", err);
      setDetailsError("Unable to load user details.");
    } finally {
      setDetailsLoading(false);
    }
  };

  // Filter + sort
  const filteredUsers = useMemo(() => {
    const result = users.filter((user) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        user.name?.toLowerCase().includes(searchText) ||
        user.email?.toLowerCase().includes(searchText) ||
        user.address?.toLowerCase().includes(searchText);

      const matchesRole =
        role === "all" || user.role === role;

      return matchesSearch && matchesRole;
    });

    result.sort((a, b) => {
      const first = String(
        a[sortConfig.key] ?? ""
      ).toLowerCase();

      const second = String(
        b[sortConfig.key] ?? ""
      ).toLowerCase();

      const comparison = first.localeCompare(second);

      return sortConfig.direction === "asc"
        ? comparison
        : -comparison;
    });

    return result;
  }, [users, search, role, sortConfig]);

  const sortArrow = (key) => {
    if (sortConfig.key !== key) return "↕";

    return sortConfig.direction === "asc"
      ? "↑"
      : "↓";
  };

  // Form
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      password: "",
      address: "",
      role: "normal_user",
    });

    setCreateError("");
    setCreateSuccess("");
  };

  // Create user
  const handleCreateUser = async (e) => {
    e.preventDefault();

    setCreating(true);
    setCreateError("");
    setCreateSuccess("");

    if (form.name.trim().length < 20 || form.name.trim().length > 60) {
      setCreateError("Name must be between 20 and 60 characters.");
      setCreating(false);
      return;
    }

    if (form.address.length > 400) {
      setCreateError("Address cannot exceed 400 characters.");
      setCreating(false);
      return;
    }

    if (
      form.password.length < 8 ||
      form.password.length > 16 ||
      !/[A-Z]/.test(form.password) ||
      !/[^A-Za-z0-9]/.test(form.password)
    ) {
      setCreateError(
        "Password must be 8–16 characters and include at least one uppercase letter and one special character."
      );
      setCreating(false);
      return;
    }

    try {
      const response = await axiosInstance.post(
        "/admin/users",
        {
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          address: form.address.trim(),
          role: form.role,
        }
      );

      setCreateSuccess(
        response.data.message || "User created successfully."
      );

      resetForm();

      await fetchUsers();

      setTimeout(() => {
        setShowAddUser(false);
        setCreateSuccess("");
      }, 800);
    } catch (err) {
      console.error("Failed to create user:", err);

      setCreateError(
        err.response?.data?.message ||
          "Unable to create user."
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
              Users
            </h1>

            <p className="text-ink-500 mt-2">
              View, search and manage registered users across Roxiler.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              resetForm();
              setShowAddUser(true);
            }}
            className="rounded-xl bg-ink-950 px-5 py-3 text-sm font-semibold text-white hover:bg-ink-800 transition"
          >
            + Add user
          </button>
        </div>

        {/* Search + filter */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mb-6">
          <div className="flex flex-col md:flex-row gap-4">

            <div className="flex-1">
              <label className="block text-sm font-medium text-ink-700 mb-2">
                Search users
              </label>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email or address..."
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
              />
            </div>

            <div className="w-full md:w-56">
              <label className="block text-sm font-medium text-ink-700 mb-2">
                Role
              </label>

              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 bg-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
              >
                <option value="all">All roles</option>
                <option value="admin">Administrator</option>
                <option value="normal_user">Normal user</option>
                <option value="store_owner">Store owner</option>
              </select>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {detailsError && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {detailsError}
          </div>
        )}

        {/* Table */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

          <div className="px-6 py-5 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-ink-950">
              All users
            </h2>

            <p className="text-sm text-ink-500 mt-1">
              {loading
                ? "Loading users..."
                : `${filteredUsers.length} user${
                    filteredUsers.length === 1 ? "" : "s"
                  }`}
            </p>
          </div>

          {loading ? (
            <div className="px-6 py-12 text-center text-ink-500">
              Loading users...
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-lg font-medium text-ink-950">
                No users found
              </p>

              <p className="text-sm text-ink-500 mt-1">
                Try changing your search or filter.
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
                      onClick={() => handleSort("role")}
                      className="px-6 py-4 text-sm font-semibold text-ink-700 cursor-pointer whitespace-nowrap"
                    >
                      Role {sortArrow("role")}
                    </th>

                    <th className="px-6 py-4 text-sm font-semibold text-ink-700">
                      Actions
                    </th>

                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="hover:bg-slate-50 transition"
                    >

                      <td className="px-6 py-4">
                        <p className="font-medium text-ink-950">
                          {user.name}
                        </p>
                      </td>

                      <td className="px-6 py-4 text-sm text-ink-600">
                        {user.email}
                      </td>

                      <td className="px-6 py-4 text-sm text-ink-600">
                        {user.address || "—"}
                      </td>

                      <td className="px-6 py-4">
                        <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-ink-700">
                          {user.role}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleViewUser(user.id)}
                          disabled={detailsLoading}
                          className="text-sm font-medium text-amber-600 hover:text-amber-700 disabled:opacity-50"
                        >
                          {detailsLoading
                            ? "Loading..."
                            : "View details"}
                        </button>
                      </td>

                    </tr>
                  ))}

                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* USER DETAILS MODAL */}
      {selectedUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <p className="text-sm font-medium uppercase tracking-wide text-amber-600">
                  User details
                </p>

                <h2 className="mt-1 text-xl font-semibold text-ink-950">
                  {selectedUser.name}
                </h2>
              </div>

              <button
                onClick={() => setSelectedUser(null)}
                className="text-2xl leading-none text-ink-400 hover:text-ink-700"
              >
                ×
              </button>
            </div>

            <div className="space-y-5 px-6 py-6">

              <div>
                <p className="text-sm text-ink-500">Email</p>
                <p className="mt-1 font-medium text-ink-950">
                  {selectedUser.email}
                </p>
              </div>

              <div>
                <p className="text-sm text-ink-500">Address</p>
                <p className="mt-1 font-medium text-ink-950">
                  {selectedUser.address || "—"}
                </p>
              </div>

              <div>
                <p className="text-sm text-ink-500">Role</p>
                <span className="mt-1 inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-ink-700">
                  {selectedUser.role}
                </span>
              </div>

              {selectedUser.role === "store_owner" && (
                <div className="rounded-xl bg-amber-50 border border-amber-100 p-4">
                  <p className="text-sm font-medium text-amber-800">
                    Store rating
                  </p>

                  <div className="mt-2 flex items-center gap-3">
                    <span className="text-2xl font-semibold text-ink-950">
                      {selectedUser.rating ?? "—"}
                    </span>

                    <span className="text-xl text-amber-500">
                      ★
                    </span>

                    <span className="text-sm text-ink-500">
                      ({selectedUser.ratingCount ?? 0} rating
                      {selectedUser.ratingCount === 1 ? "" : "s"})
                    </span>
                  </div>
                </div>
              )}

              <div>
                <p className="text-sm text-ink-500">Created</p>

                <p className="mt-1 font-medium text-ink-950">
                  {selectedUser.created_at
                    ? new Date(
                        selectedUser.created_at
                      ).toLocaleDateString()
                    : "—"}
                </p>
              </div>

            </div>

            <div className="flex justify-end border-t border-slate-200 px-6 py-4">
              <button
                onClick={() => setSelectedUser(null)}
                className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-ink-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ADD USER MODAL */}
      {showAddUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          onClick={() => !creating && setShowAddUser(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <p className="text-sm font-medium uppercase tracking-wide text-amber-600">
                  User management
                </p>

                <h2 className="text-xl font-semibold text-ink-950 mt-1">
                  Add user
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowAddUser(false)}
                disabled={creating}
                className="text-2xl leading-none text-ink-400 hover:text-ink-700 disabled:opacity-50"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleCreateUser}>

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
                    Name
                  </label>

                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    minLength={20}
                    maxLength={60}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />

                  <p className="text-xs text-ink-400 mt-1">
                    20–60 characters
                  </p>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-2">
                    Email
                  </label>

                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="user@example.com"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-2">
                    Password
                  </label>

                  <input
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                    maxLength={16}
                    placeholder="8–16 chars, uppercase + special"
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
                    maxLength={400}
                    rows={3}
                    placeholder="Address"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none resize-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />

                  <p className="text-xs text-ink-400 mt-1">
                    Maximum 400 characters
                  </p>
                </div>

                {/* Role */}
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-2">
                    Role
                  </label>

                  <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 bg-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  >
                    <option value="normal_user">
                      Normal user
                    </option>

                    <option value="admin">
                      Administrator
                    </option>
                  </select>
                </div>

              </div>

              {/* Footer */}
              <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-4">

                <button
                  type="button"
                  onClick={() => setShowAddUser(false)}
                  disabled={creating}
                  className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-ink-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={creating}
                  className="rounded-xl bg-ink-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-800 disabled:opacity-50"
                >
                  {creating ? "Creating..." : "Create user"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}