import React from "react";
import { UtensilsCrossed, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="header-container">
      <div className="brand-badge">
        <Sparkles size={14} />
        <span>AI Recipe Assistant</span>
      </div>
      <div className="brand-title-wrapper">
        <div className="brand-logo-icon">
          <UtensilsCrossed size={38} strokeWidth={2.4} />
        </div>
        <h1 className="brand-title">Ready2Cook</h1>
      </div>
      <p className="header-subtitle">
        Turn what you have into something delicious.
      </p>
    </header>
  );
}
