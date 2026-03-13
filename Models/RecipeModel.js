import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    instructions: { type: String, required: true },
    description: { type: String, required: true },
    ingredient1: { type: String },
    ingredient2: { type: String },
    ingredient3: { type: String },
    qty1: { type: String },
    qty2: { type: String },
    qty3: { type: String },
    image: { type: String, required: true }, //URL
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt
);

export const Recipe = mongoose.model("Recipe", recipeSchema);
