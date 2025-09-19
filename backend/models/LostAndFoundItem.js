const mongoose = require("mongoose");

const lostAndFoundSchema = new mongoose.Schema(
  {
    itemName: { type: String, required: true }, // keep consistent with frontend
    description: { type: String, required: true },
    location: { type: String, required: true },
    status: { 
      type: String, 
      enum: ["lost", "found", "claimed"], 
      default: "lost" 
    },
    reportedBy: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: false // 🔑 optional for now, will be required after auth
    },
    claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    claimedAt: { type: Date },
    date: { type: Date, default: Date.now }, // auto-assign current date
    imageUrl: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("LostAndFoundItem", lostAndFoundSchema);
