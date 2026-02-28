import { Schema, model, Types } from "mongoose";

const tripSchema = new Schema(
  {
    customerId: { type: Types.ObjectId, ref: "User", required: true },
    driverId: { type: Types.ObjectId, ref: "User", default: null },
    city: { type: String, required: true },
    type: { type: String, enum: ["cab", "goods"], required: true },
    pickup: { type: String, required: true },
    drop: { type: String, required: true },
    distanceKm: { type: Number, default: 0 },
    fare: { type: Number, required: true },
    status: {
      type: String,
      enum: ["requested", "assigned", "started", "completed", "cancelled"],
      default: "requested",
    },
  },
  { timestamps: true }
);

export default model("Trip", tripSchema);