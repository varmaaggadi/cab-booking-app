import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    phone: { type: String, unique: true, required: true },
    role: { type: String, enum: ["customer", "driver", "admin"], default: "customer" },
  },
  { timestamps: true }
);

export default model("User", userSchema);
