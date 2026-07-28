import React from "react";
import { ChefHat, Sparkles, Clock, ArrowDown } from "lucide-react";

const FEATURE_HINTS = [
  { icon: <ChefHat size={18} />, text: "Describe ingredients naturally — no need for a formal list" },
  { icon: <Clock size={18} />, text: 'Mention time constraints like "under 20 minutes"' },
  { icon: <Sparkles size={18} />, text: 'Include preferences like "spicy", "vegetarian", or "quick breakfast"' },
];

export default function EmptyState() {
  return (
    <div className="empty-state-container" aria-label="No recipe yet">
      <div className="empty-state-icon-ring">
        <ChefHat size={32} strokeWidth={1.8} />
      </div>

      <div className="empty-state-text">
        <h3 className="empty-state-title">Your recipe will appear here</h3>
        <p className="empty-state-description">
          Enter your available ingredients above, then click{" "}
          <strong>Generate Recipe</strong>. Ready2Cook will craft a personalised
          recipe in seconds.
        </p>
      </div>

      <div className="empty-state-hints">
        {FEATURE_HINTS.map((hint, idx) => (
          <div key={idx} className="hint-item">
            <span className="hint-icon">{hint.icon}</span>
            <span className="hint-text">{hint.text}</span>
          </div>
        ))}
      </div>

      <div className="empty-state-arrow">
        <ArrowDown size={20} className="arrow-bounce" />
        <span>Try one of the example prompts below</span>
      </div>
    </div>
  );
}
