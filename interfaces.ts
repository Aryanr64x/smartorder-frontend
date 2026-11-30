// A menu row as the chat backend returns it (the full `menu` table row).
// Only id + name are guaranteed; the rest is used for display when present.
export interface MenuItem {
  id: number;
  name: string;
  price?: number;
  description?: string;
  vegnonveg?: boolean; // true = veg
  food_type?: string;
  // Dish photo (Supabase Storage). null/absent = no photo yet.
  image_url?: string | null;
  // "own" = taken at this restaurant; "library" = generic photo of the dish,
  // shown with a "Representative photo" tag.
  image_source?: "own" | "library" | null;
}

export interface Message {
  role: "user" | "bot";
  content: string;
  items?: MenuItem[];
  // "detail" = the reply is about one dish; show it as a full card, not a list.
  view?: MenuView;
  isVoice?: boolean; // was this message triggered by voice?
}
 
export type MenuView = "list" | "detail";

export type VoiceState = "idle" | "listening" | "processing" | "speaking";

// Display-only — the backend re-prices every order from the DB.
export const formatPrice = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
