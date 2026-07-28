import { z } from "zod";

/**
 * Zod schema for Ready2Cook structured recipe data.
 * Validates recipes returned from AI generation or API requests.
 */
export const ingredientSchema = z.object({
  name: z.string().min(1, { message: "Ingredient name cannot be empty." }),
  quantity: z.number().nonnegative({ message: "Quantity must be a non-negative number." }),
  unit: z.string().default(""),
});

export const stepSchema = z.object({
  id: z.number().int().positive({ message: "Step ID must be a positive integer." }),
  instruction: z.string().min(1, { message: "Step instruction cannot be empty." }),
});

export const swapSchema = z.object({
  ingredient: z.string().min(1, { message: "Swap ingredient name cannot be empty." }),
  alternatives: z.array(z.string()).default([]),
});

export const recipeSchema = z.object({
  title: z.string().min(1, { message: "Title cannot be empty." }),
  description: z.string().min(1, { message: "Description cannot be empty." }),
  servings: z.number().positive({ message: "Servings must be a positive number." }),
  prepTime: z.number().nonnegative({ message: "Prep time must be non-negative." }),
  cookTime: z.number().nonnegative({ message: "Cook time must be non-negative." }),
  difficulty: z.enum(["Easy", "Medium", "Hard"], {
    errorMap: () => ({ message: "Difficulty must be 'Easy', 'Medium', or 'Hard'." }),
  }),
  ingredients: z
    .array(ingredientSchema)
    .min(1, { message: "Recipe must contain at least one ingredient." }),
  steps: z
    .array(stepSchema)
    .min(1, { message: "Recipe must contain at least one step." }),
  swaps: z.array(swapSchema).default([]),
  tips: z.array(z.string()).default([]),
});

/**
 * Helper to validate any recipe data against the schema.
 * @param {unknown} data
 * @returns {z.SafeParseReturnType<any, any>}
 */
export function validateRecipe(data) {
  return recipeSchema.safeParse(data);
}

/**
 * Mock recipe object matching the schema for development & testing.
 */
export const mockRecipe = {
  title: "Spicy Paneer & Cheese Toastie",
  description: "A quick 20-minute crisp toasted sandwich packed with spiced paneer, onions, tomatoes, and gooey melted cheese.",
  servings: 2,
  prepTime: 10,
  cookTime: 10,
  difficulty: "Easy",
  ingredients: [
    { name: "Paneer (Cottage Cheese)", quantity: 150, unit: "g" },
    { name: "Bread Slices", quantity: 4, unit: "slices" },
    { name: "Cheese (Slice or Grated)", quantity: 2, unit: "slices" },
    { name: "Tomato (finely chopped)", quantity: 1, unit: "medium" },
    { name: "Onion (finely chopped)", quantity: 1, unit: "medium" },
    { name: "Green Chilli (finely chopped)", quantity: 1, unit: "tsp" },
    { name: "Butter", quantity: 1, unit: "tbsp" },
  ],
  steps: [
    { id: 1, instruction: "Chop the onions, tomatoes, and green chillies finely." },
    { id: 2, instruction: "Crumble the paneer into a bowl and mix with chopped veggies and a pinch of salt." },
    { id: 3, instruction: "Place the paneer mixture on 2 bread slices, top with cheese slices, and cover with remaining bread." },
    { id: 4, instruction: "Spread butter on the outer sides of the bread and grill on a pan until golden and crisp." },
    { id: 5, instruction: "Slice diagonally and serve warm with ketchup or mint chutney." },
  ],
  swaps: [
    { ingredient: "Paneer", alternatives: ["Tofu", "Boiled Potato", "Chicken"] },
    { ingredient: "Butter", alternatives: ["Ghee", "Olive Oil"] },
  ],
  tips: [
    "Toast on medium-low heat to allow cheese to melt thoroughly without burning the bread.",
    "Add a sprinkle of chaat masala for an authentic spicy street-food flavor.",
  ],
};
