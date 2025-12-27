import mongoose, { model } from "mongoose"

const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    parent: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    properties: [{
      name: { type: String },
      values: [{ type: String }]
    }],
  },
  {
    timestamps: true,
  }
)

export const Category = mongoose.models.Category || model("Category", CategorySchema)

