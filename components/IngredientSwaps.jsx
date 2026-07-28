import React from "react";
import { ArrowRightLeft, Repeat } from "lucide-react";

export default function IngredientSwaps({ swaps = [] }) {
  if (!swaps || swaps.length === 0) return null;

  return (
    <div className="ingredient-swaps-container">
      <div className="section-header">
        <h3 className="section-title">
          <ArrowRightLeft size={20} className="section-icon" />
          Smart Ingredient Substitutions
        </h3>
        <span className="section-subtitle">
          Missing an ingredient? Swap with items you might have in your pantry.
        </span>
      </div>

      <div className="swaps-grid">
        {swaps.map((swap, idx) => (
          <div key={idx} className="swap-card">
            <div className="swap-original">
              <span className="swap-label">Original</span>
              <strong className="swap-ingredient-name">{swap.ingredient}</strong>
            </div>

            <div className="swap-divider">
              <Repeat size={16} />
            </div>

            <div className="swap-alternatives">
              <span className="swap-label">Alternatives</span>
              <div className="alt-pills">
                {swap.alternatives.map((alt, altIdx) => (
                  <span key={altIdx} className="alt-pill">
                    {alt}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
