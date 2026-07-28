import React, { useState } from "react";
import RecipeHeader from "./RecipeHeader";
import IngredientList from "./IngredientList";
import CookingSteps from "./CookingSteps";
import IngredientSwaps from "./IngredientSwaps";
import RecipeTips from "./RecipeTips";

export default function RecipeCard({ recipe }) {
  const baseServings = recipe?.servings || 2;
  const [currentServings, setCurrentServings] = useState(baseServings);

  if (!recipe) return null;

  return (
    <article className="card recipe-card-container">
      <RecipeHeader
        title={recipe.title}
        description={recipe.description}
        prepTime={recipe.prepTime}
        cookTime={recipe.cookTime}
        difficulty={recipe.difficulty}
        servings={currentServings}
        onServingsChange={setCurrentServings}
      />

      <hr className="recipe-divider" />

      <IngredientList
        ingredients={recipe.ingredients}
        baseServings={baseServings}
        currentServings={currentServings}
      />

      <hr className="recipe-divider" />

      <CookingSteps steps={recipe.steps} />

      {recipe.swaps && recipe.swaps.length > 0 && (
        <>
          <hr className="recipe-divider" />
          <IngredientSwaps swaps={recipe.swaps} />
        </>
      )}

      {recipe.tips && recipe.tips.length > 0 && (
        <>
          <hr className="recipe-divider" />
          <RecipeTips tips={recipe.tips} />
        </>
      )}
    </article>
  );
}
