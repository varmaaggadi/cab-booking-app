import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import tripRoutes from "./routes/trip.routes";
import driverRoutes from "./routes/driver.routes";
const app = express();



app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use("/auth", authRoutes);
app.use("/trips", tripRoutes);
app.use("/drivers", driverRoutes);

export default app;