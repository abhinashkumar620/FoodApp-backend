import mongoose from "mongoose";

const savedRecipeSchema = new mongoose.Schema(
    {
        recipe: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Recipe", // Must match your Recipe model name
            required: true
        },

    },
);

export const SavedRecipe = mongoose.model("SavedRecipe", savedRecipeSchema);
