import { Request, Response } from "express";
import DriverProfile from "../models/DriverProfile";
import User from "../models/User";

// User applies as driver
export const applyAsDriver = async (req: any, res: Response) => {
  try {
    const { city, vehicleType } = req.body;
    const userId = req.user.userId;

    // Check if already applied
    const existing = await DriverProfile.findOne({ userId });
    if (existing) {
      return res.status(400).json({ message: "Already applied as driver" });
    }

    const profile = await DriverProfile.create({
      userId,
      city,
      vehicleType,
      approved: false,
    });

    // Optionally update user role to driver (pending approval)
    await User.findByIdAndUpdate(userId, { role: "driver" });

    res.json({ message: "Driver application submitted", profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to apply as driver" });
  }
};

// Admin: get all drivers
export const getAllDrivers = async (req: Request, res: Response) => {
  const drivers = await DriverProfile.find().populate("userId", "phone role");
  res.json(drivers);
};

// Admin: approve driver
export const approveDriver = async (req: Request, res: Response) => {
  const { id } = req.params;

  const driver = await DriverProfile.findById(id);
  if (!driver) return res.status(404).json({ message: "Driver not found" });

  driver.approved = true;
  await driver.save();

  res.json({ message: "Driver approved", driver });
};