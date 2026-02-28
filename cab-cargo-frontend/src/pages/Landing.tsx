import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
      }}
    >
      <h1>🚖 Cab & Cargo</h1>
      <p>Book your cab or goods vehicle easily</p>

      <button
        style={{ padding: "12px 24px", fontSize: 16 }}
        onClick={() => navigate("/login")}
      >
        🚀 Get Started
      </button>
    </div>
  );
}