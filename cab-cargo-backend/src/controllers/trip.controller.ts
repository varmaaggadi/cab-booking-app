import { Response } from "express";
import Trip from "../models/Trip";
import { AuthRequest } from "../middleware/auth";
import DriverProfile from "../models/DriverProfile";
import User from "../models/User";

// Simple fare calc (MVP): base + perKm * distance
const PRICING: Record<string, { base: number; perKm: number }> = {
  cab: { base: 100, perKm: 14 },
  goods: { base: 200, perKm: 25 },
};

export const createTrip = async (req: AuthRequest, res: Response) => {
  const { city, type, pickup, drop, distanceKm } = req.body;
  if (!city || !type || !pickup || !drop) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const pricing = PRICING[type];
  if (!pricing) return res.status(400).json({ message: "Invalid trip type" });

  const dist = Number(distanceKm || 0);
  const fare = pricing.base + pricing.perKm * dist;

  // 🔍 Find an approved driver for this city + vehicle type
  const driverProfile = await DriverProfile.findOne({
    city,
    vehicleType: type,
    approved: true,
  });

  let driverId: any = null;
  let status: string = "requested";

  if (driverProfile) {
    driverId = driverProfile.userId;
    status = "assigned";
  }

  const trip = await Trip.create({
    customerId: req.user!.userId,
    city,
    type,
    pickup,
    drop,
    distanceKm: dist,
    fare,
    driverId,
    status,
  });

  res.status(201).json(trip);
};

export const getMyTrips = async (req: AuthRequest, res: Response) => {
  const role = req.user!.role;
  const userId = req.user!.userId;

  let filter: any = {};
  if (role === "customer") filter.customerId = userId;
  if (role === "driver") filter.driverId = userId;

  const trips = await Trip.find(filter)
    .sort({ createdAt: -1 })
    .populate("customerId", "phone")
    .populate("driverId", "phone");

  res.json(trips);
};

export const assignDriver = async (req: AuthRequest, res: Response) => {
  const { tripId, driverId } = req.body;
  if (!tripId || !driverId) return res.status(400).json({ message: "tripId and driverId required" });

  const trip = await Trip.findByIdAndUpdate(
    tripId,
    { driverId, status: "assigned" },
    { new: true }
  );

  if (!trip) return res.status(404).json({ message: "Trip not found" });
  res.json(trip);
};

export const updateStatus = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  const allowed = ["started", "completed", "cancelled"];
  if (!allowed.includes(status)) return res.status(400).json({ message: "Invalid status" });

  const trip = await Trip.findByIdAndUpdate(id, { status }, { new: true });
  if (!trip) return res.status(404).json({ message: "Trip not found" });
  
  res.json(trip);
};
export const getAllTrips = async (req: any, res: any) => {
  try {
    const trips = await Trip.find()
      .sort({ createdAt: -1 })
      .populate("customerId", "phone")
      .populate("driverId", "phone");

    res.json(trips);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch trips" });
  }
};