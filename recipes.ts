export type Recipe = {
  id: string;
  title: string;
  description: string;
  cuisine: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  emoji: string;
  accent: string;
};

export const recipes: Recipe[] = [
  {
    id: "creamy-tomato-pasta",
    title: "Creamy Tomato Pasta",
    description: "A comforting bowl of pasta tossed in a rich tomato and basil sauce.",
    cuisine: "Italian",
    minutes: 25,
    difficulty: "Easy",
    category: "Dinner",
    emoji: "🍝",
    accent: "peach",
  },
  {
    id: "avocado-toast",
    title: "Avocado Breakfast Toast",
    description: "Crunchy sourdough topped with creamy avocado, lemon and chilli flakes.",
    cuisine: "Modern",
    minutes: 10,
    difficulty: "Easy",
    category: "Breakfast",
    emoji: "🥑",
    accent: "green",
  },
  {
    id: "veggie-buddha-bowl",
    title: "Rainbow Buddha Bowl",
    description: "A colourful, nourishing bowl packed with fresh vegetables and grains.",
    cuisine: "Asian-inspired",
    minutes: 30,
    difficulty: "Medium",
    category: "Lunch",
    emoji: "🥗",
    accent: "yellow",
  },
  {
    id: "blueberry-pancakes",
    title: "Fluffy Blueberry Pancakes",
    description: "Soft, golden pancakes with juicy blueberries and a drizzle of maple syrup.",
    cuisine: "American",
    minutes: 20,
    difficulty: "Easy",
    category: "Breakfast",
    emoji: "🥞",
    accent: "lavender",
  },
  {
    id: "paneer-tikka-wrap",
    title: "Paneer Tikka Wrap",
    description: "Spiced paneer, crunchy salad and mint yogurt wrapped in a soft roti.",
    cuisine: "Indian",
    minutes: 35,
    difficulty: "Medium",
    category: "Lunch",
    emoji: "🌯",
    accent: "peach",
  },
  {
    id: "chocolate-mug-cake",
    title: "Chocolate Mug Cake",
    description: "A quick, gooey chocolate treat made in a mug when cravings strike.",
    cuisine: "Dessert",
    minutes: 8,
    difficulty: "Easy",
    category: "Dessert",
    emoji: "🍫",
    accent: "lavender",
  },
];
