import mongoose from "mongoose";

const explanationSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    issue: {
      title: String,
      url: String,
      labels: [String],
      repo: String,
    },
    result: { type: Object, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Explanation", explanationSchema);