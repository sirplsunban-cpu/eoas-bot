import mongoose from "mongoose";

export async function connectMongo(uri) {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(uri);
  console.log("✅ MongoDB connected");
}

const userSchema = new mongoose.Schema({
  discordId: { type: String, unique: true, required: true },
  cxpTotal: { type: Number, default: 0 },
  joinedAt: { type: Date, default: Date.now }
});

export const User = mongoose.model("User", userSchema);
