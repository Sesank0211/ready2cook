import React from "react";
import { Minus, Plus, Users } from "lucide-react";

export default function ServingControl({ servings, onServingsChange }) {
  const handleDecrement = () => {
    if (servings > 1) {
      onServingsChange(servings - 1);
    }
  };

  const handleIncrement = () => {
    onServingsChange(servings + 1);
  };

  return (
    <div className="serving-control" aria-label="Adjust recipe servings">
      <div className="serving-label">
        <Users size={18} className="serving-icon" />
        <span>Servings</span>
      </div>
      <div className="serving-stepper">
        <button
          type="button"
          className="stepper-btn"
          onClick={handleDecrement}
          disabled={servings <= 1}
          aria-label="Decrease servings"
          title="Decrease servings"
        >
          <Minus size={16} />
        </button>
        <span className="serving-count" aria-live="polite" aria-atomic="true">
          {servings}
        </span>
        <button
          type="button"
          className="stepper-btn"
          onClick={handleIncrement}
          aria-label="Increase servings"
          title="Increase servings"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
