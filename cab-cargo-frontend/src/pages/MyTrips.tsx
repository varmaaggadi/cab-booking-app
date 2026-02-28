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

export default function MyTrips() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [msg, setMsg] = useState("");

  const loadTrips = async () => {
    try {
      const res = await api.get("/trips/my");
      setTrips(res.data);
    } catch (e) {
      setMsg("Failed to load trips");
    }
  };

  useEffect(() => {
    loadTrips();
  }, []);

  const updateStatus = async (tripId: string, status: string) => {
    try {
      await api.patch(`/trips/${tripId}/status`, { status });
      loadTrips(); // refresh list
    } catch (e) {
      alert("Failed to update status");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>My Trips</h2>

      {msg && <p>{msg}</p>}
      {trips.length === 0 && <p>No trips yet.</p>}

      {trips.map((t) => (
        <div
          key={t._id}
          style={{
            border: "1px solid #ccc",
            padding: 12,
            marginBottom: 12,
            borderRadius: 6,
          }}
        >
          <div>
            <strong>{t.city}</strong> | {t.type.toUpperCase()}
          </div>
          <div>
            {t.pickup} → {t.drop}
          </div>

          <div>
            💰 Fare: <strong>₹{t.fare}</strong>
          </div>

          <div>
            📌 Status:{" "}
            <strong
              style={{
                color:
                  t.status === "completed"
                    ? "green"
                    : t.status === "cancelled"
                    ? "red"
                    : "orange",
              }}
            >
              {t.status}
            </strong>
          </div>

          <div>
            🚖 Driver:{" "}
            {t.driverId ? (
              <span style={{ color: "green" }}>Assigned</span>
            ) : (
              <span style={{ color: "gray" }}>Not assigned yet</span>
            )}
          </div>

          <div style={{ marginTop: 10 }}>
            {t.status === "requested" && (
              <button
                onClick={() => updateStatus(t._id, "cancelled")}
                style={{ marginRight: 10 }}
              >
                Cancel Trip
              </button>
            )}
            <div>
  🚖 Driver Contact:{" "}
  {t.driverId ? (
    <strong>{(t.driverId as any).phone}</strong>
  ) : (
    "Not assigned yet"
  )}
</div>

            {t.status === "assigned" && (
              <button
                onClick={() => updateStatus(t._id, "completed")}
                style={{ marginRight: 10 }}
              >
                Mark Completed
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}