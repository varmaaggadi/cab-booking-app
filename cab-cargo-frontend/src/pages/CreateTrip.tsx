import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function CreateTrip() {
  const [city, setCity] = useState("Hyderabad");
  const [type, setType] = useState<"cab" | "goods">("cab");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [distanceKm, setDistanceKm] = useState<number>(10);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string>("");
  const navigate = useNavigate();

  const createTrip = async () => {
    setMsg("");

    if (!pickup || !drop) {
      setMsg("Please enter pickup and drop locations");
      return;
    }

    try {
      setLoading(true);
      await api.post("/trips", {
        city,
        type,
        pickup,
        drop,
        distanceKm,
      });

      setMsg("✅ Trip created successfully!");
      setTimeout(() => {
        navigate("/my-trips");
      }, 800);
    } catch (e: any) {
      setMsg(e?.response?.data?.message || "❌ Failed to create trip");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "20px auto" }}>
      <h2>Create Trip</h2>

      <div>
        <label>City</label>
        <br />
        <input value={city} onChange={(e) => setCity(e.target.value)} />
      </div>

      <div>
        <label>Type</label>
        <br />
        <select value={type} onChange={(e) => setType(e.target.value as any)}>
          <option value="cab">Cab</option>
          <option value="goods">Goods</option>
        </select>
      </div>

      <div>
        <label>Pickup</label>
        <br />
        <input value={pickup} onChange={(e) => setPickup(e.target.value)} />
      </div>

      <div>
        <label>Drop</label>
        <br />
        <input value={drop} onChange={(e) => setDrop(e.target.value)} />
      </div>

      <div>
        <label>Distance (km)</label>
        <br />
        <input
          type="number"
          value={distanceKm}
          onChange={(e) => setDistanceKm(Number(e.target.value))}
        />
      </div>

      <br />

      <button onClick={createTrip} disabled={loading}>
        {loading ? "Creating..." : "Create Trip"}
      </button>

      {msg && <p>{msg}</p>}
    </div>
  );
}