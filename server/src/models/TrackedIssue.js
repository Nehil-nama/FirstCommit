import mongoose from "mongoose";

const trackedSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    url: { type: String, required: true },
    title: String,
    repo: String,
    status: {
      type: String,
      enum: ["saved", "in_progress", "pr_opened", "merged"],
      default: "saved",
    },
    checklist: { type: [String], default: [] },
  },
  { timestamps: true }
);

trackedSchema.index({ user: 1, url: 1 }, { unique: true });

export default mongoose.model("TrackedIssue", trackedSchema);