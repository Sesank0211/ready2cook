import React from "react";
import { Clock, Flame, ChefHat, Sparkles } from "lucide-react";
import ServingControl from "./ServingControl";

export default function RecipeHeader({
  title,
  description,
  prepTime,
  cookTime,
  difficulty,
  servings,
  onServingsChange,
}) {
  const totalTime = (prepTime || 0) + (cookTime || 0);

  const getDifficultyBadgeClass = (level) => {
    switch (level?.toLowerCase()) {
      case "easy":
        return "badge-easy";
      case "medium":
        return "badge-medium";
      case "hard":
        return "badge-hard";
      default:
        return "badge-easy";
    }
  };

  return (
    <div className="recipe-header">
      <div className="recipe-header-top">
        <div className="recipe-header-badges">
          <span className="recipe-ai-badge">
            <Sparkles size={14} /> Generated Recipe
          </span>
          <span className={`difficulty-badge ${getDifficultyBadgeClass(difficulty)}`}>
            <ChefHat size={14} /> {difficulty}
          </span>
        </div>

        <h2 className="recipe-title">{title}</h2>
        <p className="recipe-description">{description}</p>
      </div>

      <div className="recipe-meta-bar">
        <div className="meta-items-group">
          <div className="meta-item">
            <Clock size={18} className="meta-icon" />
            <div>
              <span className="meta-label">Prep Time</span>
              <span className="meta-value">{prepTime} mins</span>
            </div>
          </div>

          <div className="meta-item">
            <Flame size={18} className="meta-icon" />
            <div>
              <span className="meta-label">Cook Time</span>
              <span className="meta-value">{cookTime} mins</span>
            </div>
          </div>

          <div className="meta-item meta-item-total">
            <Clock size={18} className="meta-icon total-icon" />
            <div>
              <span className="meta-label">Total Time</span>
              <span className="meta-value total-value">{totalTime} mins</span>
            </div>
          </div>
        </div>

        <ServingControl servings={servings} onServingsChange={onServingsChange} />
      </div>
    </div>
  );
}
