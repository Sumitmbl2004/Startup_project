import mongoose from "mongoose";

const dealSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String
    },
    partner: {
      type: String
    },
    category: {
      type: String
    },
    isLocked: {
      type: Boolean,
      default: false
    },
    eligibility: {
      type: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("Deal", dealSchema);
