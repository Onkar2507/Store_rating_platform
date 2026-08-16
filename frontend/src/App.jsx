import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import Layout from "./components/Layout";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import ChangePassword from "./pages/ChangePassword";

import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminStores from "./pages/admin/Stores";

import StoreList from "./pages/user/StoreList";
import OwnerDashboard from "./pages/owner/OwnerDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Everything below shares the navbar layout */}
          <Route element={<Layout />}>

            <Route path="/" element={<Home />} />

            {/* Any authenticated role */}
            <Route element={<ProtectedRoute />}>
              <Route
                path="/password"
                element={<ChangePassword />}
              />
            </Route>

            {/* Admin only */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>

              <Route
                path="/admin"
                element={<AdminDashboard />}
              />

              <Route
                path="/admin/users"
                element={<AdminUsers />}
              />

              <Route
                path="/admin/stores"
                element={<AdminStores />}
              />

            </Route>

            {/* Normal user only */}
            <Route
              element={
                <ProtectedRoute allowedRoles={["normal_user"]} />
              }
            >
              <Route
                path="/stores"
                element={<StoreList />}
              />
            </Route>

            {/* Store owner only */}
            <Route
              element={
                <ProtectedRoute allowedRoles={["store_owner"]} />
              }
            >
              <Route
                path="/owner"
                element={<OwnerDashboard />}
              />
            </Route>

          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}