import React from "react";
import { AlertTriangle, RefreshCw, WifiOff, KeyRound, Sparkles } from "lucide-react";

export default function ErrorState({ error, onRetry, category = "general" }) {
  if (!error) return null;

  const getCategoryConfig = (cat) => {
    switch (cat) {
      case "network":
        return {
          icon: <WifiOff size={22} className="error-state-icon" />,
          title: "Connection Issue",
          badgeClass: "badge-network",
        };
      case "config":
        return {
          icon: <KeyRound size={22} className="error-state-icon" />,
          title: "Configuration Required",
          badgeClass: "badge-config",
        };
      case "ai":
        return {
          icon: <Sparkles size={22} className="error-state-icon" />,
          title: "Recipe Generation Issue",
          badgeClass: "badge-ai",
        };
      default:
        return {
          icon: <AlertTriangle size={22} className="error-state-icon" />,
          title: "Unable to Generate Recipe",
          badgeClass: "badge-general",
        };
    }
  };

  const config = getCategoryConfig(category);

  return (
    <div className="card error-state-card" role="alert">
      <div className="error-state-header">
        <div className="error-icon-wrapper">
          {config.icon}
        </div>
        <div className="error-header-text">
          <span className={`error-category-badge ${config.badgeClass}`}>
            {config.title}
          </span>
          <h3 className="error-state-title">Something went wrong</h3>
        </div>
      </div>

      <p className="error-state-message">{error}</p>

      {onRetry && (
        <div className="error-state-actions">
          <button
            type="button"
            className="btn btn-primary btn-retry"
            onClick={onRetry}
            id="retry-generation-btn"
          >
            <RefreshCw size={16} />
            <span>Try Again</span>
          </button>
        </div>
      )}
    </div>
  );
}
