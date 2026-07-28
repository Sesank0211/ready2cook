import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { validateRecipe } from "@/lib/recipeSchema";

const MAX_PROMPT_LENGTH = 500;
const API_TIMEOUT_MS = 20000; // 20 second timeout for server AI call

// JSON Schema contract for Gemini Structured Output
const RECIPE_JSON_SCHEMA = {
  type: "object",
  properties: {
    title: { type: "string", description: "Clear, appetizing recipe title" },
    description: { type: "string", description: "Brief engaging overview of the dish" },
    servings: { type: "integer", description: "Number of servings (must be >= 1)" },
    prepTime: { type: "integer", description: "Prep time in minutes (>= 0)" },
    cookTime: { type: "integer", description: "Cook time in minutes (>= 0)" },
    difficulty: {
      type: "string",
      enum: ["Easy", "Medium", "Hard"],
      description: "Cooking difficulty level",
    },
    ingredients: {
      type: "array",
      description: "List of ingredients required",
      items: {
        type: "object",
        properties: {
          name: { type: "string", description: "Ingredient name" },
          quantity: { type: "number", description: "Numeric quantity" },
          unit: { type: "string", description: "Measurement unit (e.g., g, tbsp, cup, slices)" },
        },
        required: ["name", "quantity", "unit"],
      },
    },
    steps: {
      type: "array",
      description: "Sequential preparation steps",
      items: {
        type: "object",
        properties: {
          id: { type: "integer", description: "Step number starting from 1" },
          instruction: { type: "string", description: "Clear cooking instruction" },
        },
        required: ["id", "instruction"],
      },
    },
    swaps: {
      type: "array",
      description: "Suggested ingredient substitutions",
      items: {
        type: "object",
        properties: {
          ingredient: { type: "string", description: "Original ingredient to substitute" },
          alternatives: {
            type: "array",
            items: { type: "string" },
            description: "List of practical substitute options",
          },
        },
        required: ["ingredient", "alternatives"],
      },
    },
    tips: {
      type: "array",
      description: "Useful chef tips or serving suggestions",
      items: { type: "string" },
    },
  },
  required: [
    "title",
    "description",
    "servings",
    "prepTime",
    "cookTime",
    "difficulty",
    "ingredients",
    "steps",
    "swaps",
    "tips",
  ],
};

const SYSTEM_INSTRUCTION = `You are Ready2Cook, an expert chef AI assistant.
Your goal is to convert the user's free-form kitchen ingredients and prompt into EXACTLY ONE practical, delicious, and realistic recipe.

Rules:
1. Focus primarily on using the ingredients provided by the user.
2. You may assume basic household pantry items (e.g., water, salt, oil, black pepper, sugar) if needed.
3. Provide realistic ingredient quantities (numbers) and units (e.g., g, tbsp, tsp, cups, pieces).
4. Provide clear, chronological step-by-step instructions with positive integer IDs starting from 1.
5. Rate difficulty as "Easy", "Medium", or "Hard".
6. Provide practical ingredient swaps/substitutions.
7. Provide helpful cooking tips or serving ideas.
8. Output ONLY structured JSON adhering strictly to the required schema. Do NOT wrap in markdown code blocks or add extra text.`;

export async function POST(request) {
  const startTime = Date.now();

  try {
    // 1 & 2. Parse request body safely
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request payload. Please provide valid JSON input.",
          category: "input",
        },
        { status: 400 }
      );
    }

    if (!body || typeof body.prompt !== "string") {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter some ingredients first.",
          category: "input",
        },
        { status: 400 }
      );
    }

    const trimmedPrompt = body.prompt.trim();

    // 1 & 2. Handle empty or whitespace-only input
    if (!trimmedPrompt) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter some ingredients first.",
          category: "input",
        },
        { status: 400 }
      );
    }

    // 3. Handle input exceeding max length
    if (trimmedPrompt.length > MAX_PROMPT_LENGTH) {
      return NextResponse.json(
        {
          success: false,
          error: `Your input is too long. Please keep it under ${MAX_PROMPT_LENGTH} characters.`,
          category: "input",
        },
        { status: 400 }
      );
    }

    // --- Developer Simulation Triggers for Manual Testing ---
    if (trimmedPrompt === "SIMULATE_EMPTY_RESPONSE") {
      return NextResponse.json(
        { success: false, error: "The AI returned an empty response. Please try again.", category: "ai" },
        { status: 502 }
      );
    }
    if (trimmedPrompt === "SIMULATE_MALFORMED_JSON") {
      return NextResponse.json(
        { success: false, error: "We couldn't generate a valid recipe. Please try again.", category: "ai" },
        { status: 502 }
      );
    }
    if (trimmedPrompt === "SIMULATE_SCHEMA_FAILURE") {
      return NextResponse.json(
        { success: false, error: "The recipe did not meet our quality standards. Please try again.", category: "ai" },
        { status: 502 }
      );
    }
    if (trimmedPrompt === "SIMULATE_API_FAILURE") {
      return NextResponse.json(
        { success: false, error: "Our AI service encountered a temporary issue. Please try again.", category: "ai" },
        { status: 503 }
      );
    }

    // 6. Missing Gemini API Key check
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "your_api_key_here") {
      console.warn("[Ready2Cook Dev Log] GEMINI_API_KEY is missing or unconfigured in environment.");
      return NextResponse.json(
        {
          success: false,
          error: "Server configuration missing: GEMINI_API_KEY is not configured in .env.local.",
          category: "config",
        },
        { status: 500 }
      );
    }

    console.log(`[Ready2Cook Dev Log] Request initiated (${trimmedPrompt.length} chars): "${trimmedPrompt.slice(0, 45)}..."`);

    // 5 & 11. Call Gemini with timeout wrapper
    const ai = new GoogleGenAI({ apiKey });

    // Setup server abort controller for timeout handling
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT_MS);

    let geminiResponse;
    try {
      geminiResponse = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: `User kitchen ingredients and prompt: "${trimmedPrompt}"`,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: RECIPE_JSON_SCHEMA,
          temperature: 0.7,
        },
      });
    } catch (apiError) {
      clearTimeout(timeoutId);
      console.error("[Ready2Cook Dev Log] Gemini API Call Error:", apiError?.message || apiError);

      if (apiError.name === "AbortError") {
        return NextResponse.json(
          {
            success: false,
            error: "The recipe request timed out. Please try again.",
            category: "ai",
          },
          { status: 504 }
        );
      }

      return NextResponse.json(
        {
          success: false,
          error: "Our AI service encountered a temporary issue. Please try again.",
          category: "ai",
        },
        { status: 503 }
      );
    } finally {
      clearTimeout(timeoutId);
    }

    const rawText = geminiResponse?.text;

    // 7. Gemini returning empty response
    if (!rawText) {
      console.error("[Ready2Cook Dev Log] Gemini returned empty text content.");
      return NextResponse.json(
        {
          success: false,
          error: "The AI returned an empty response. Please try again.",
          category: "ai",
        },
        { status: 502 }
      );
    }

    // 8. Gemini returning malformed JSON
    let parsedRecipe;
    try {
      parsedRecipe = JSON.parse(rawText);
    } catch (jsonErr) {
      console.error("[Ready2Cook Dev Log] Failed to parse JSON from Gemini:", jsonErr);
      return NextResponse.json(
        {
          success: false,
          error: "We couldn't generate a valid recipe. Please try again.",
          category: "ai",
        },
        { status: 502 }
      );
    }

    // 9 & 10. Gemini returning wrong shape / Zod validation failure
    const validationResult = validateRecipe(parsedRecipe);

    if (!validationResult.success) {
      console.error(
        "[Ready2Cook Dev Log] Zod Validation Error:",
        JSON.stringify(validationResult.error.format(), null, 2)
      );
      return NextResponse.json(
        {
          success: false,
          error: "The recipe did not meet our quality standards. Please try again.",
          category: "ai",
        },
        { status: 502 }
      );
    }

    const duration = Date.now() - startTime;
    console.log(`[Ready2Cook Dev Log] Recipe generated successfully in ${duration}ms: "${validationResult.data.title}"`);

    return NextResponse.json(
      {
        success: true,
        recipe: validationResult.data,
      },
      { status: 200 }
    );
  } catch (err) {
    // Catch-all server error handler (never leaks stack trace to client)
    console.error("[Ready2Cook Dev Log] Unexpected Server Error:", err?.message || err);

    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong while generating your recipe.",
        category: "general",
      },
      { status: 500 }
    );
  }
}
