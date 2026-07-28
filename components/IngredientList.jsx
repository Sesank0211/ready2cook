import React, { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";

export default function IngredientList({ ingredients = [], baseServings = 2, currentServings = 2 }) {
  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (index) => {
    setCheckedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const scaleQuantity = (quantity) => {
    if (typeof quantity !== "number" || isNaN(quantity)) return quantity;
    if (!baseServings || baseServings <= 0) return quantity;

    const scaled = (quantity / baseServings) * currentServings;
    // Format to 2 decimal places maximum, or integer if whole
    return Math.round(scaled * 100) / 100;
  };

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="ingredient-list-container">
      <div className="section-header">
        <h3 className="section-title">
          <ShoppingBag size={20} className="section-icon" />
          Ingredients
        </h3>
        <span className="section-subtitle">
          {checkedCount} of {ingredients.length} gathered
        </span>
      </div>

      <ul className="ingredient-grid" aria-label="Ingredients checklist">
        {ingredients.map((ing, idx) => {
          const isChecked = Boolean(checkedItems[idx]);
          const displayQty = scaleQuantity(ing.quantity);

          return (
            <li
              key={idx}
              className={`ingredient-item ${isChecked ? "is-checked" : ""}`}
              onClick={() => toggleCheck(idx)}
            >
              <div
                className={`custom-checkbox ${isChecked ? "checked" : ""}`}
                role="checkbox"
                aria-checked={isChecked}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === " " || e.key === "Enter") {
                    e.preventDefault();
                    toggleCheck(idx);
                  }
                }}
                aria-label={`Mark ${ing.name} as gathered`}
              >
                {isChecked && <Check size={14} strokeWidth={3} />}
              </div>

              <div className="ingredient-details">
                <span className="ingredient-quantity">
                  {displayQty} {ing.unit}
                </span>
                <span className="ingredient-name">{ing.name}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
