import React, { useState, useEffect } from "react";
import { Sparkles, Clock } from "lucide-react";

// Rotating tip messages shown while AI is thinking
const LOADING_TIPS = [
  "Analysing your ingredients…",
  "Crafting step-by-step instructions…",
  "Calculating realistic quantities…",
  "Thinking of smart ingredient swaps…",
  "Almost ready — adding chef tips…",
];

export default function RecipeSkeleton() {
  const [isSlow, setIsSlow] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    // Cycle through loading tips every 2.5 s
    const tipInterval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % LOADING_TIPS.length);
    }, 2500);

    // Show slow-request reassurance after 8 s
    const slowTimer = setTimeout(() => setIsSlow(true), 8000);

    return () => {
      clearInterval(tipInterval);
      clearTimeout(slowTimer);
    };
  }, []);

  return (
    <article
      className="card recipe-skeleton-container"
      aria-busy="true"
      aria-label="Generating recipe, please wait"
    >
      {/* Animated status bar at top */}
      <div className="skeleton-status-bar">
        <div className="skeleton-status-dot" />
        <span className="skeleton-status-label">{LOADING_TIPS[tipIndex]}</span>
      </div>

      {/* Title & description block */}
      <div className="skeleton-header">
        <div className="skeleton-badge-row">
          <div className="skeleton-pill skeleton-anim" style={{ width: "130px", height: "26px" }} />
          <div className="skeleton-pill skeleton-anim" style={{ width: "72px", height: "26px" }} />
        </div>
        <div className="skeleton-line skeleton-anim" style={{ width: "68%", height: "34px", marginTop: "10px" }} />
        <div className="skeleton-line skeleton-anim" style={{ width: "92%", height: "18px", marginTop: "8px" }} />
        <div className="skeleton-line skeleton-anim" style={{ width: "55%", height: "18px", marginTop: "5px" }} />
      </div>

      {/* Slow-request notice (appears after 8 s) */}
      {isSlow && (
        <div className="skeleton-slow-notice" role="status">
          <Clock size={15} className="slow-notice-icon" />
          <span>The recipe is taking a little longer than usual — hang tight!</span>
        </div>
      )}

      {/* Meta-bar placeholder */}
      <div className="skeleton-meta-bar">
        {[100, 100, 100, 130].map((w, i) => (
          <div
            key={i}
            className="skeleton-pill skeleton-anim"
            style={{ width: `${w}px`, height: "38px" }}
          />
        ))}
      </div>

      <hr className="recipe-divider" />

      {/* Ingredients grid */}
      <div className="skeleton-section">
        <div className="skeleton-section-label">
          <div className="skeleton-line skeleton-anim" style={{ width: "140px", height: "22px" }} />
          <div className="skeleton-line skeleton-anim" style={{ width: "90px", height: "16px" }} />
        </div>
        <div className="skeleton-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="skeleton-card skeleton-anim" style={{ height: "50px" }} />
          ))}
        </div>
      </div>

      <hr className="recipe-divider" />

      {/* Steps list */}
      <div className="skeleton-section">
        <div className="skeleton-line skeleton-anim" style={{ width: "200px", height: "22px" }} />
        {/* Progress bar placeholder */}
        <div className="skeleton-progress-track skeleton-anim" />
        <div className="skeleton-steps-stack">
          {[72, 56, 64, 56].map((h, i) => (
            <div key={i} className="skeleton-card skeleton-anim" style={{ height: `${h}px` }} />
          ))}
        </div>
      </div>

      {/* Footer note */}
      <div className="skeleton-footer-note" aria-hidden="true">
        <Sparkles size={15} className="brand-logo-icon" />
        <span>Ready2Cook AI is generating your recipe…</span>
      </div>
    </article>
  );
}
