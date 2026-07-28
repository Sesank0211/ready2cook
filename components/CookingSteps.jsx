import React, { useState } from "react";
import { CheckCircle2, ListOrdered, Sparkles } from "lucide-react";

export default function CookingSteps({ steps = [] }) {
  const [completedSteps, setCompletedSteps] = useState({});

  const toggleStep = (stepId) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepId]: !prev[stepId],
    }));
  };

  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPercent = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  return (
    <div className="cooking-steps-container">
      <div className="section-header">
        <div>
          <h3 className="section-title">
            <ListOrdered size={20} className="section-icon" />
            Step-by-Step Preparation
          </h3>
          <span className="section-subtitle">
            {completedCount} of {steps.length} steps completed ({progressPercent}%)
          </span>
        </div>

        {progressPercent === 100 && (
          <span className="all-completed-badge">
            <Sparkles size={14} /> All steps done! Enjoy your meal!
          </span>
        )}
      </div>

      {/* Progress Bar */}
      <div className="progress-bar-track" aria-hidden="true">
        <div
          className="progress-bar-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="steps-stack" aria-label="Cooking instructions list">
        {steps.map((step) => {
          const isDone = Boolean(completedSteps[step.id]);

          return (
            <div
              key={step.id}
              className={`step-card ${isDone ? "is-completed" : ""}`}
              onClick={() => toggleStep(step.id)}
            >
              <div className="step-number-badge">
                {isDone ? <CheckCircle2 size={18} /> : step.id}
              </div>

              <div className="step-content">
                <p className="step-instruction">{step.instruction}</p>
              </div>

              <button
                type="button"
                className={`step-toggle-btn ${isDone ? "btn-done" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleStep(step.id);
                }}
                aria-label={`Mark step ${step.id} as ${isDone ? "incomplete" : "complete"}`}
              >
                {isDone ? "Completed" : "Mark Done"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
