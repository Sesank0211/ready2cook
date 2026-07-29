# Ready2Cook

**Ready2Cook** is an AI-powered recipe generator that converts whatever ingredients you have on hand into a complete, structured recipe. You describe your kitchen in natural language — the app handles the rest.

Built as an internship submission project demonstrating full-stack Next.js development, structured AI output, runtime schema validation, and production-quality error handling.

---

## Features

- **Free-form ingredient input** — describe ingredients naturally ("I have paneer, onion and bread. Something spicy under 20 minutes.")
- **Gemini AI recipe generation** — sends your prompt server-side to Google's Gemini 2.5 Flash model
- **Structured AI output** — Gemini returns JSON directly via structured output mode, not unstructured prose
- **Zod schema validation** — every AI response is validated at runtime before being sent to the frontend; malformed output is rejected cleanly
- **Serving scaling** — adjust servings with ＋/－ controls; ingredient quantities scale proportionally in real time without re-calling the AI
- **Interactive ingredient checklist** — check off ingredients as you gather them; checked items are visually struck through
- **Cooking step progress tracker** — mark each step as complete with a live progress bar and completion counter
- **Ingredient swap suggestions** — each recipe includes practical substitutions for key ingredients
- **Production-quality error handling** — distinguishes invalid user input, malformed AI responses, network failures, and API configuration issues with clear user-facing messages
- **Stale-response protection** — if the user submits a second request before the first returns, the older response is always discarded; only the latest request updates the UI
- **Responsive UI** — fully usable on desktop, tablet, and mobile with adaptive layouts and accessible touch targets
- **Loading skeleton** — a detailed skeleton screen mirrors the real recipe layout while generation is in progress; includes a slow-request notice for requests exceeding 8 seconds
- **Reduced-motion support** — all animations respect `prefers-reduced-motion`

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| UI | React 19, Vanilla CSS |
| Icons | [Lucide React](https://lucide.dev/) |
| AI | [Google Gemini 2.5 Flash](https://deepmind.google/technologies/gemini/) via `@google/genai` SDK |
| Schema Validation | [Zod 4](https://zod.dev/) |
| Runtime | Node.js (server-side API route) |

---

## Architecture

```
User types free-form ingredients
        ↓
  React (client) — validates input length/emptiness
        ↓
  POST /api/recipe — Next.js server-side route
        ↓
  Google Gemini 2.5 Flash
  (structured JSON output mode — responseSchema enforced)
        ↓
  JSON response parsed + validated against Zod recipeSchema
        ↓
  Validated recipe object returned to client
        ↓
  React recipe components render the result
  (RecipeHeader, IngredientList, CookingSteps, IngredientSwaps, RecipeTips)
```

The `GEMINI_API_KEY` never leaves the server. The client only receives the validated recipe JSON or a user-safe error message.

---

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd flam
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure your Gemini API key

Copy the example environment file:

```bash
cp .env.local.example .env.local
```

Open `.env.local` and replace the placeholder with your real key:

```env
GEMINI_API_KEY=your_key_here
```

> **Important:** Never prefix this key with `NEXT_PUBLIC_`. It must remain server-side only.  
> Get a free API key at [Google AI Studio](https://aistudio.google.com/app/apikey).

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other commands

```bash
npm run build   # Build for production
npm run start   # Run the production build locally
```

---

## Structured AI Output

Instead of prompting Gemini to return a recipe as plain text and then trying to parse it, Ready2Cook uses Gemini's **structured output** mode:

- `responseMimeType: "application/json"` tells the model to return JSON only.
- `responseSchema` provides an explicit JSON Schema object defining every field, type, and constraint the response must satisfy.

This means the model is constrained at inference time, not just by prompt instructions. The resulting JSON is then independently validated by Zod before it is ever returned to the frontend. If the output doesn't pass the schema — for any reason — the user receives a controlled error instead of broken UI or a crash.

---

## Failure Handling

Every failure mode is handled at an appropriate layer:

| Scenario | Handling |
|---|---|
| Empty or whitespace-only input | Client-side + server-side validation; user sees a clear prompt |
| Input too long | Rejected before the API call; user is told the character limit |
| Missing API key | Server detects unconfigured env variable; returns a config error |
| Gemini API error / network failure | Caught in `try/catch`; returns a user-safe 503 message |
| Gemini returns empty response | Detected explicitly; returns a 502 with a retry prompt |
| Gemini returns malformed JSON | `JSON.parse` failure caught; clean error returned |
| Gemini returns valid JSON, wrong shape | Zod `safeParse` fails; error returned without crashing |
| Request taking too long | 25-second client-side `AbortController` timeout + 8-second "still working" skeleton notice |
| Stale response from a superseded request | Monotonically incrementing request ID guards every `await` checkpoint; stale continuations exit silently without touching state |

Stack traces and internal error details are logged server-side only. The frontend never receives them.

---

## AI Usage Note

AI coding assistants were used throughout this project to assist with:

- Brainstorming architecture decisions and component structure
- Implementation guidance for Next.js App Router conventions and the `@google/genai` SDK
- Debugging and identifying edge cases (race conditions, schema validation gaps, reduced-motion handling)
- Code review and refactoring suggestions

All generated code was reviewed, understood, and verified by the developer before being accepted. The final architecture, design decisions, and quality requirements were directed by the developer.

---

## Known Limitations

- **Recipe accuracy depends on the AI model** — Gemini generates plausible recipes but is not a certified culinary source. Quantities and cooking times should be reviewed, especially for baking.
- **Dietary and allergy safety** — generated recipes should not be relied upon as definitive guidance for managing allergies or medical dietary requirements.
- **No cloud persistence** — recipes are not saved between sessions. Refreshing the page clears the current recipe.
- **Free-tier API rate limits** — Gemini API free-tier accounts have per-minute and per-day request limits. Heavy use may result in temporary throttling.
- **Single recipe per request** — the app generates one recipe per prompt. It does not offer alternative recipe options.

---

## Time Spent

Approximately ** 1 hour**.



---
## Video Demo Link
https://drive.google.com/file/d/1cI8-Otf2fZuhu8L1nBBfwS9DACuk-59H/view?usp=drive_link


## Future Improvements

- **Recipe history** — save and browse previously generated recipes using `localStorage` or a lightweight database
- **Favourite recipes** — let users bookmark and revisit recipes they liked
- **Print / export** — generate a clean printable or PDF view of a recipe
- **Dietary filters** — allow users to specify dietary restrictions (vegan, gluten-free, etc.) as persistent preferences rather than repeating them per prompt
- **Ingredient image recognition** — let users photograph their fridge contents rather than typing ingredients
- **Multi-language support** — generate recipes in the user's preferred language
