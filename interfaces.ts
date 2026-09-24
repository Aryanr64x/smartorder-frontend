// A menu row as the chat backend returns it (the full `menu` table row).
// Only id + name are guaranteed; the rest is used for display when present.
export interface MenuItem {
  id: number;
  name: string;
  price?: number;
  description?: string;
  vegnonveg?: boolean; // true = veg
  food_type?: string;
}

export interface Message {
  role: "user" | "bot";
  content: string;
  items?: MenuItem[];
  isVoice?: boolean; // was this message triggered by voice?
}
 
export type VoiceState = "idle" | "listening" | "processing" | "speaking";

// Display-only — the backend re-prices every order from the DB.
export const formatPrice = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
