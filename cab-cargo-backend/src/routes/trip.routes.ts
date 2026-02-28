import { Router } from "express";
import { authMiddleware, requireRole } from "../middleware/auth";
import { createTrip, getMyTrips, assignDriver, updateStatus, getAllTrips } from "../controllers/trip.controller";
const router = Router();

// Customer creates trip
router.post("/", authMiddleware, requireRole(["customer"]), createTrip);

// Customer/Driver sees their trips
router.get("/my", authMiddleware, getMyTrips);

// Admin assigns driver
router.post("/assign", authMiddleware, requireRole(["admin"]), assignDriver);
// Admin gets all trips
router.get("/", getAllTrips);
// Driver/Admin updates status
router.patch("/:id/status", authMiddleware, requireRole(["driver", "admin"]), updateStatus);

export default router;