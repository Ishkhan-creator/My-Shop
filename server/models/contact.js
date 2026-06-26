import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null, // optional (guest users can also send messages)
    },

    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// OPTIONAL: prevent spam duplicates (same user + same message)
contactSchema.index(
  { email: 1, message: 1 },
  { unique: false }
);

export default mongoose.model("Contact", contactSchema);