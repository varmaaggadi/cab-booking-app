import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role"); // "customer" | "driver" | "admin"

  return (
    <div style={{ padding: 20 }}>
      <h1>✅ Dashboard</h1>

      {role === "customer" && (
        <>
          <p>Welcome, Customer 👤</p>

          <button onClick={() => navigate("/create-trip")} style={{ marginRight: 10 }}>
            Create Trip
          </button>

          <button onClick={() => navigate("/my-trips")} style={{ marginRight: 10 }}>
            My Trips
          </button>

          <button onClick={() => navigate("/driver/apply")}>
            Apply as Driver
          </button>
        </>
      )}

      {role === "driver" && (
        <>
          <p>Welcome, Driver 🚖</p>

          <button onClick={() => navigate("/driver")}>
            Go to Driver Dashboard
          </button>
        </>
      )}

      
      {!role && <p>Role not found. Please login again.</p>}
    </div>
  );
}