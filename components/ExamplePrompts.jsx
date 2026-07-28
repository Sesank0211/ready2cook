import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";

export default function ExamplePrompts({ onSelectPrompt }) {
  const prompts = [
    {
      id: 1,
      text: "Paneer, onion, tomato, bread and cheese. Something spicy under 20 minutes.",
      category: "Quick & Spicy",
    },
    {
      id: 2,
      text: "Eggs, bread, milk and potatoes. Make me a quick breakfast.",
      category: "Breakfast Special",
    },
    {
      id: 3,
      text: "Rice, carrots, capsicum and soy sauce. I want something simple.",
      category: "Simple & Comfort",
    },
  ];

  return (
    <section className="examples-section">
      <div className="examples-header">
        <h3 className="examples-title">
          <Sparkles size={18} style={{ color: "var(--brand-primary)" }} />
          Need inspiration? Try these prompts
        </h3>
        <span className="examples-hint">Click any prompt to populate your kitchen list</span>
      </div>

      <div className="prompts-grid">
        {prompts.map((prompt) => (
          <button
            key={prompt.id}
            type="button"
            className="prompt-card"
            onClick={() => onSelectPrompt(prompt.text)}
            id={`example-prompt-${prompt.id}`}
          >
            <div className="prompt-card-icon">
              <Sparkles size={16} />
            </div>
            <p className="prompt-card-text">&ldquo;{prompt.text}&rdquo;</p>
            <span className="prompt-card-action">
              Use Prompt <ArrowRight size={12} style={{ display: "inline", marginLeft: "2px" }} />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
