import React from "react";
import { ChefHat, RotateCcw, AlertCircle, CookingPot, Loader2 } from "lucide-react";

export default function IngredientInput({
  value,
  onChange,
  onGenerate,
  onClear,
  validationError,
  isLoading = false,
  maxLength = 500,
}) {
  const charCount = value.length;

  const handleKeyDown = (e) => {
    if (!isLoading && (e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      onGenerate();
    }
  };

  return (
    <section className="card input-section">
      <div className="input-header">
        <h2 className="input-heading">
          <CookingPot size={22} className="brand-logo-icon" />
          What&apos;s in your kitchen?
        </h2>
        <p className="input-description">
          List ingredients you have on hand, preferred cooking time, or dietary requests in natural language.
        </p>
      </div>

      <div className="textarea-wrapper">
        <textarea
          id="ingredient-input"
          className={`ingredient-textarea ${validationError ? "has-error" : ""}`}
          placeholder="I have paneer, tomatoes, onions, bread and cheese. I want something spicy and quick."
          rows={5}
          maxLength={maxLength}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          aria-label="Kitchen ingredients input"
        />
        <div className="char-counter">
          {charCount} / {maxLength} characters
        </div>
      </div>

      {validationError && (
        <div className="validation-alert" role="alert">
          <AlertCircle size={18} />
          <span>{validationError}</span>
        </div>
      )}

      <div className="button-group">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onGenerate}
          disabled={isLoading}
          id="generate-recipe-btn"
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              <span>Creating recipe…</span>
            </>
          ) : (
            <>
              <ChefHat size={18} />
              <span>Generate Recipe</span>
            </>
          )}
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={onClear}
          disabled={isLoading || (!value && !validationError)}
          id="clear-input-btn"
        >
          <RotateCcw size={16} />
          <span>Clear</span>
        </button>
      </div>
    </section>
  );
}
