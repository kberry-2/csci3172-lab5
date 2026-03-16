import express from "express";
import serverless from "serverless-http";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const router = express.Router();

const API_KEY = process.env.SPOONACULAR_API_KEY;
const BASE_URL = "https://api.spoonacular.com/recipes/complexSearch";

router.get("/recipes", async (req, res) => {
  const ingredients = req.query.ingredients;
  const diet = req.query.diet || "";

  if (!ingredients || ingredients.trim() === "") {
    return res.status(400).json({ error: "Ingredients are required" });
  }

  if (!API_KEY) {
    return res.status(500).json({ error: "Missing API key" });
  }

  try {
    const url =
      BASE_URL +
      "?includeIngredients=" + encodeURIComponent(ingredients.trim()) +
      "&diet=" + encodeURIComponent(diet) +
      "&number=6" +
      "&addRecipeInformation=true" +
      "&apiKey=" + API_KEY;

    const response = await fetch(url);
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      return res.status(404).json({ error: "No recipes found" });
    }

    const recipes = [];

    for (let i = 0; i < data.results.length; i++) {
      const recipe = data.results[i];

      recipes.push({
        id: recipe.id,
        title: recipe.title,
        image: recipe.image,
        vegetarian: recipe.vegetarian,
        vegan: recipe.vegan,
        glutenFree: recipe.glutenFree,
        readyInMinutes: recipe.readyInMinutes,
        sourceUrl: recipe.sourceUrl,
        ingredients: recipe.extendedIngredients || [],
        instructions: recipe.instructions || "No instructions available."
      });
    }

    res.json({ recipes });
  } catch (error) {
    console.log("Backend error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

app.use("/api", router);

export { app };
export const handler = serverless(app);