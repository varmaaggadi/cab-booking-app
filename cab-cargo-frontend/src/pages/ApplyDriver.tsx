import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function ApplyDriver() {
  const [city, setCity] = useState("Hyderabad");
  const [vehicleType, setVehicleType] = useState<"cab" | "goods">("cab");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const apply = async () => {
    setMsg("");
    try {
      setLoading(true);
      await api.post("/drivers/apply", { city, vehicleType });
      setMsg("✅ Application submitted! Please wait for admin approval.");
      setTimeout(() => {
        navigate("/driver"); // go to driver dashboard
      }, 1000);
    } catch (e: any) {
      setMsg(e?.response?.data?.message || "❌ Failed to apply as driver");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "20px auto" }}>
      <h2>Apply as Driver</h2>

      <div>
        <label>City</label>
        <br />
        <input value={city} onChange={(e) => setCity(e.target.value)} />
      </div>

      <div>
        <label>Vehicle Type</label>
        <br />
        <select
          value={vehicleType}
          onChange={(e) => setVehicleType(e.target.value as "cab" | "goods")}
        >
          <option value="cab">Cab</option>
          <option value="goods">Goods</option>
        </select>
      </div>

      <br />

      <button onClick={apply} disabled={loading}>
        {loading ? "Submitting..." : "Apply"}
      </button>

      {msg && <p>{msg}</p>}
    </div>
  );
}