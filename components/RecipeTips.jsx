import React from "react";
import { Lightbulb } from "lucide-react";

export default function RecipeTips({ tips = [] }) {
  if (!tips || tips.length === 0) return null;

  return (
    <div className="recipe-tips-container">
      <div className="section-header">
        <h3 className="section-title">
          <Lightbulb size={20} className="section-icon" />
          Chef Tips & Tricks
        </h3>
      </div>

      <ul className="tips-list" aria-label="Chef cooking tips">
        {tips.map((tip, idx) => (
          <li key={idx} className="tip-item">
            <div className="tip-bullet">
              <Lightbulb size={14} />
            </div>
            <p className="tip-text">{tip}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
