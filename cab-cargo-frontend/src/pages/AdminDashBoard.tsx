import { useEffect, useState } from "react";
import api from "../api";

type Trip = {
  _id: string;
  city: string;
  type: string;
  pickup: string;
  drop: string;
  fare: number;
  status: string;
  driverId: string | null;
};

type Driver = {
  _id: string;
  userId: { _id: string; phone: string };
  city: string;
  vehicleType: string;
  approved: boolean;
};

export default function AdminDashboard() {
  const [tab, setTab] = useState<"trips" | "drivers">("trips");
  const [trips, setTrips] = useState<Trip[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTrips = async () => {
    try {
      const res = await api.get("/trips");
      setTrips(res.data);
    } catch (e) {
      setError("Failed to load trips");
    }
  };

  const loadDrivers = async () => {
    try {
      const res = await api.get("/drivers");
      setDrivers(res.data);
    } catch (e) {
      setError("Failed to load drivers");
    }
  };

  useEffect(() => {
    setLoading(true);
    Promise.all([loadTrips(), loadDrivers()]).finally(() => setLoading(false));
  }, []);

  const approveDriver = async (id: string) => {
    try {
      await api.patch(`/drivers/${id}/approve`);
      loadDrivers();
    } catch (e) {
      alert("Failed to approve driver");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🛠️ Admin Dashboard</h1>

      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setTab("trips")} style={{ marginRight: 10 }}>
          Trips
        </button>
        <button onClick={() => setTab("drivers")}>Drivers</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && tab === "trips" && (
        <div>
          <h2>All Trips</h2>
          {trips.map((t) => (
            <div
              key={t._id}
              style={{
                border: "1px solid #ccc",
                padding: 10,
                marginBottom: 10,
              }}
            >
              <div>
                <strong>{t.city}</strong> | {t.type} | ₹{t.fare}
              </div>
              <div>
                {t.pickup} → {t.drop}
              </div>
              <div>Status: {t.status}</div>
              <div>Driver: {t.driverId ? "Assigned" : "Not assigned"}</div>
            </div>
          ))}
        </div>
      )}

      {!loading && tab === "drivers" && (
        <div>
          <h2>Drivers</h2>
          {drivers.map((d) => (
            <div
              key={d._id}
              style={{
                border: "1px solid #ccc",
                padding: 10,
                marginBottom: 10,
              }}
            >
              <div>Phone: {d.userId?.phone}</div>
              <div>City: {d.city}</div>
              <div>Vehicle: {d.vehicleType}</div>
              <div>Status: {d.approved ? "Approved" : "Pending"}</div>

              {!d.approved && (
                <button onClick={() => approveDriver(d._id)}>
                  Approve Driver
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}