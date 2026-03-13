import { Recipe } from '../Models/RecipeModel.js'
import { SavedRecipe } from '../Models/SaveModel.js'

export const CreateRecipe = async (req, res) => {

    const { title, instructions, description, ingredient1, ingredient2, ingredient3, qty1, qty2, qty3, image } = req.body;

    // Create recipe in MongoDB
    try {
        const recipe = await Recipe.create({
            title,
            instructions,
            description,
            ingredient1,
            ingredient2,
            ingredient3,
            qty1,
            qty2,
            qty3,
            image,
            createdBy: req.user._id,
        });
        //  const createdBy = req.user?._id;

        res.status(201).json({
            message: "Recipe created successfully",
            recipe,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }



}

export const getAllRecipe = async (req, res) => {
    try {
        const recipes = await Recipe.find().sort({ createdAt: -1 }); // fetch all recipes
        const count = recipes.length;        // total number of recipes

        res.status(200).json({
            message: "Recipes fetched successfully",
            recipes, // renamed from recipe to be plural
            count
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

export const getOneRecipe = async (req, res) => {
    const id = req.params.id
    try {
        const recipe = await Recipe.findById(id);

        if (!recipe) {
            return res.status(404).json({ message: "Recipe does not exist" });
        }

        res.status(200).json({
            message: "Recipe fetched successfully",
            recipe
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error while fetching recipe", error: error.message });
    }

}

export const getRecipeByUserId = async (req, res) => {
    const userId = req.params.id;

    try {
        const recipes = await Recipe.find({ createdBy: userId }).sort({ createdAt: -1 });

        if (!recipes || recipes.length === 0) {
            return res.status(404).json({ message: "No recipes found for this user" });
        }

        res.status(200).json({
            message: "Recipes fetched successfully for this user",
            count: recipes.length,
            recipes
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error while fetching recipes", error: error.message });
    }
};

export const EditRecipe = async (req, res) => {
    const { id } = req.params;
    const {
        title,
        instructions,
        description,
        ingredient1,
        ingredient2,
        ingredient3,
        qty1,
        qty2,
        qty3,
        imgUrl
    } = req.body;

    try {
        const recipe = await Recipe.findByIdAndUpdate(
            id,
            {
                title,
                instructions,
                description,
                ingredient1,
                ingredient2,
                ingredient3,
                qty1,
                qty2,
                qty3,
                image: imgUrl // update image using imgUrl
            },
            { new: true }
        );

        if (!recipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        res.status(200).json({
            message: "Recipe updated successfully",
            recipe,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};
// Delete a recipe
export const DeleteRecipe = async (req, res) => {
    const { id } = req.params;

    try {
        const recipe = await Recipe.findByIdAndDelete(id);

        if (!recipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        res.status(200).json({
            message: "Recipe deleted successfully",
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};



// saved recipe 
export const savedRecipe = async (req, res) => {
    const id = req.params.id;
    try {
        let recipe = await SavedRecipe.findOne({ recipe: id })
        if (recipe) return res.json({ message: "recipe already exist" })
        recipe = await SavedRecipe.create({ recipe: id })
        res.json({ message: "Recipe save SuccessFully...!",recipe })

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error while saving recipe", error: error.message });
    }

}
export const allSaveRecipe = async (req, res) => {
  try {
    const saved = await SavedRecipe.find()
      .populate("recipe")   // 👈 FULL RECIPE DATA

    res.status(200).json({
      success: true,
      saved
    })

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    })
  }
}