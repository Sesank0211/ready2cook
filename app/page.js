"use client";

import React, { useState, useRef } from "react";
import Header from "@/components/Header";
import IngredientInput from "@/components/IngredientInput";
import ExamplePrompts from "@/components/ExamplePrompts";
import RecipeCard from "@/components/RecipeCard";
import RecipeSkeleton from "@/components/RecipeSkeleton";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";

export default function Home() {
  const [ingredients, setIngredients] = useState("");
  const [validationError, setValidationError] = useState("");
  const [apiError, setApiError] = useState("");
  const [errorCategory, setErrorCategory] = useState("general");
  const [isLoading, setIsLoading] = useState(false);
  const [activeRecipe, setActiveRecipe] = useState(null);

  // Ref for the active AbortController — lets us cancel the in-flight fetch.
  const abortControllerRef = useRef(null);

  // Monotonically incrementing counter. Every call to fetchRecipe gets its
  // own ID. Any async continuation (after fetch, after .json()) checks that
  // its own ID still matches the current value before writing to state.
  const requestIdRef = useRef(0);

  const handleInputChange = (text) => {
    setIngredients(text);
    if (validationError) setValidationError("");
    if (apiError) setApiError("");
  };

  const fetchRecipe = async (promptText) => {
    const trimmed = promptText.trim();

    // Client-side validation
    if (!trimmed) {
      setValidationError("Please enter some ingredients first.");
      setApiError("");
      setActiveRecipe(null);
      return;
    }

    if (trimmed.length > 500) {
      setValidationError("Your input is too long. Please keep it under 500 characters.");
      setApiError("");
      setActiveRecipe(null);
      return;
    }

    // --- Start a new request ---

    // 1. Best-effort: abort the previous in-flight network request.
    //    The browser will cancel the HTTP request where possible. However,
    //    if the response has already arrived (bytes fully received), the
    //    abort may not fire — that case is handled by the ID guard below.
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // 2. Stamp this invocation with a unique, incrementing request ID.
    //    Every awaited checkpoint below checks `thisRequestId === requestIdRef.current`
    //    before touching any React state. If a newer request has started in
    //    the meantime, the condition is false and we return silently.
    const thisRequestId = ++requestIdRef.current;

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setValidationError("");
    setApiError("");
    setIsLoading(true);
    setActiveRecipe(null);

    // Client-side 25 s safety timeout.
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 25000);

    try {
      const response = await fetch("/api/recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      // Staleness check #1 — after the fetch resolves.
      // If a newer request has already started, discard this response silently.
      if (thisRequestId !== requestIdRef.current) return;

      const data = await response.json().catch(() => null);

      // Staleness check #2 — after parsing JSON.
      // JSON parsing is async; a new request could have fired during it.
      if (thisRequestId !== requestIdRef.current) return;

      if (!response.ok || !data || !data.success) {
        const msg = data?.error || "We couldn't generate a valid recipe. Please try again.";
        const cat = data?.category || "ai";
        setApiError(msg);
        setErrorCategory(cat);
        setActiveRecipe(null);
      } else {
        setActiveRecipe(data.recipe);
        setApiError("");
      }
    } catch (err) {
      clearTimeout(timeoutId);

      // Staleness check in the catch block — if this request was superseded,
      // the abort was intentional. Don't show any error to the user; the
      // loading/result state already reflects the newer request.
      if (thisRequestId !== requestIdRef.current) return;

      if (err.name === "AbortError") {
        // Abort came from our 25 s timeout (user's own request timed out).
        setApiError("The recipe is taking longer than expected. Please try again.");
        setErrorCategory("ai");
      } else {
        console.error("Network or execution error:", err);
        setApiError(
          "Network error: Unable to connect to the recipe service. Please check your connection."
        );
        setErrorCategory("network");
      }
      setActiveRecipe(null);
    } finally {
      // Only lower the loading flag if this request is still the active one.
      // If a newer request is already in flight, it manages its own loading state.
      if (thisRequestId === requestIdRef.current) {
        setIsLoading(false);
      }
    }
  };

  const handleGenerateRecipe = () => fetchRecipe(ingredients);

  const handleClear = () => {
    // Abort any in-flight network request and invalidate it via the ID counter.
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    requestIdRef.current++; // Any pending async continuation will see a mismatch and exit.
    setIngredients("");
    setValidationError("");
    setApiError("");
    setActiveRecipe(null);
    setIsLoading(false);
  };

  const handleSelectExample = (promptText) => {
    setIngredients(promptText);
    fetchRecipe(promptText);
  };

  const handleRetry = () => fetchRecipe(ingredients);

  // Derived UI state — drives the output region cleanly.
  // One of: "empty" | "loading" | "error" | "recipe"
  const uiState = isLoading
    ? "loading"
    : apiError
    ? "error"
    : activeRecipe
    ? "recipe"
    : "empty";

  return (
    <main className="main-content">
      <Header />

      <IngredientInput
        value={ingredients}
        onChange={handleInputChange}
        onGenerate={handleGenerateRecipe}
        onClear={handleClear}
        validationError={validationError}
        isLoading={isLoading}
      />

      {/* The result region always exists in the DOM so its height never
          collapses to zero — prevents layout shifts between states. */}
      <div className="result-region">
        {uiState === "empty" && (
          <section aria-label="Empty state — no recipe generated yet">
            <EmptyState />
          </section>
        )}

        {uiState === "loading" && (
          <section aria-label="Generating recipe">
            <RecipeSkeleton />
          </section>
        )}

        {uiState === "error" && (
          <section aria-label="Generation error">
            <ErrorState
              error={apiError}
              category={errorCategory}
              onRetry={handleRetry}
            />
          </section>
        )}

        {uiState === "recipe" && (
          <section aria-label="Generated recipe">
            <RecipeCard recipe={activeRecipe} />
          </section>
        )}
      </div>

      {/* Example prompts are hidden while loading or a recipe is shown
          to avoid visual clutter and prevent accidental taps on mobile. */}
      {uiState === "empty" && (
        <ExamplePrompts onSelectPrompt={handleSelectExample} />
      )}
    </main>
  );
}
