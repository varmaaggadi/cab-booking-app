import React from "react";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import Login from "./pages/Login";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import CreateTrip from "./pages/CreateTrip";
import MyTrips from "./pages/MyTrips";
import AdminLogin from "./pages/Adminlogin";
import AdminDashboard from "./pages/AdminDashBoard";
import ApplyDriver from "./pages/ApplyDriver";

function RequireAuth({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
function RequireAdmin({ children }: { children: React.ReactNode }) {
  const isAdmin = localStorage.getItem("admin") === "true";
  if (!isAdmin) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

function Nav() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  return (
    <nav style={{ padding: 12, borderBottom: "1px solid #ddd", marginBottom: 16 }}>
      <Link to="/dashboard" style={{ marginRight: 12 }}>Dashboard</Link>
      <Link to="/create-trip" style={{ marginRight: 12 }}>Create Trip</Link>
      <Link to="/my-trips" style={{ marginRight: 12 }}>My Trips</Link>
      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }}
        style={{ marginLeft: 12 }}
      >
        Logout
      </button>
    </nav>
  );
}


export default function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Landing />} />
        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* Protected */}
        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          }
        />
        <Route
          path="/create-trip"
          element={
            <RequireAuth>
              <CreateTrip />
            </RequireAuth>
          }
        />
        <Route
          path="/my-trips"
          element={
            <RequireAuth>
              <MyTrips />
            </RequireAuth>
          }
        />
<Route
  path="/driver/apply"
  element={
    <RequireAuth>
      <ApplyDriver />
    </RequireAuth>
  }
/>
        {/* Root */}
        <Route
          path="/"
          element={token ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />}
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/admin/login" element={<AdminLogin />} />

<Route
  path="/admin"
  element={
    <RequireAdmin>
      <AdminDashboard />
    </RequireAdmin>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}