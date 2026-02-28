import { Schema, model, Types } from "mongoose";

const driverProfileSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true, unique: true },
    city: { type: String, required: true },
    vehicleType: { type: String, enum: ["cab", "goods"], required: true },
    approved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default model("DriverProfile", driverProfileSchema);