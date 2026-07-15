export interface Message {
  role: "user" | "bot";
  content: string;
  items?: { id: number; name: string }[];
  isVoice?: boolean; // was this message triggered by voice?
}
 
export type VoiceState = "idle" | "listening" | "processing" | "speaking";
