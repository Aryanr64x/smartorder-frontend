import axios from "axios";
import { getTableId, getRestaurantId } from "./session";
import type { MenuItem, MenuView } from "../interfaces";

const BASE = "http://localhost:8000";

// A single prior conversation turn, replayed to the (stateless) backend so the
// waiter keeps context. Roles match the backend's ChatTurn schema.
export interface HistoryTurn {
  role: "user" | "assistant";
  content: string;
}

export interface MenuResponse {
  response_text: string;
  items: MenuItem[];
  transcript?: string;      
  audio_base64?: string;
  audio_mime?: string;
}

// ── Text query (non-streaming, kept for reference) ────────────────
export async function sendTextQuery(
  query: string,
  history: HistoryTurn[] = []
): Promise<MenuResponse> {
  const res = await axios.post<MenuResponse>(`${BASE}/menu`, {
    query,
    history,
    table_id: getTableId(),
    restaurant_id: getRestaurantId(),
  });
  return res.data;
}

// ── Text streaming ────────────────────────────────────────────────
// shownItemIds: dishes on screen in the latest bot reply, in display order, so
// the backend can resolve "tell me about the second one".
export async function sendTextQueryStream(
  query: string,
  history: HistoryTurn[],
  shownItemIds: number[],
  onToken: (token: string) => void,
  onDone: (items: MenuItem[], view: MenuView) => void
): Promise<void> {
  const res = await fetch(`${BASE}/menu/stream`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query,
      history,
      shown_item_ids: shownItemIds,
      table_id: getTableId(),
      restaurant_id: getRestaurantId(),
    }),
  });

  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split("\n\n");
    buffer = events.pop() ?? "";

    for (const event of events) {
      const line = event.trim();
      if (!line.startsWith("data: ")) continue;
      try {
        const data = JSON.parse(line.slice(6));
        if (data.token) onToken(data.token);
        if (data.done)  onDone(data.items ?? [], data.view === "detail" ? "detail" : "list");
      } catch {
        console.warn("Failed to parse SSE:", line);
      }
    }
  }
}

// ── Voice streaming ───────────────────────────────────────────────
export async function sendVoiceQueryStream(
  audioBlob: Blob,
  history: HistoryTurn[],
  shownItemIds: number[],
  onTranscript: (text: string) => void,
  onText: (text: string, items: MenuItem[], view: MenuView) => void,
  onAudioChunk: (base64: string) => void,
  onDone: () => void
): Promise<void> {
  const form = new FormData();
  form.append("audio", audioBlob, "voice.webm");
  form.append("history", JSON.stringify(history));
  form.append("table_id", String(getTableId()));
  form.append("restaurant_id", String(getRestaurantId()));
  form.append("shown_item_ids", JSON.stringify(shownItemIds));

  const res = await fetch(`${BASE}/menu/voice/stream`, {
    method: "POST",
    body: form,
  });

  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split("\n\n");
    buffer = events.pop() ?? "";
    
    for (const event of events) {
      const line = event.trim();
      if (!line.startsWith("data: ")) continue;
      try {
        const data = JSON.parse(line.slice(6));
        if (data.type === "transcript")  onTranscript(data.content);
        if (data.type === "text")        onText(data.content, data.items ?? [], data.view === "detail" ? "detail" : "list");
        if (data.type === "audio_chunk") onAudioChunk(data.data);
        if (data.type === "done")        onDone();
      } catch {
        console.warn("Failed to parse SSE:", line);
      }
    }
  }
}

// ── Voice non-streaming (kept, still used as fallback) ────────────
export async function sendVoiceQuery(
  audioBlob: Blob,
  history: HistoryTurn[] = []
): Promise<MenuResponse> {
  const form = new FormData();
  form.append("audio", audioBlob, "voice.webm");
  form.append("history", JSON.stringify(history));
  form.append("table_id", String(getTableId()));
  form.append("restaurant_id", String(getRestaurantId()));
  const res = await axios.post<MenuResponse>(`${BASE}/menu/voice`, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

// ── Leads (marketing "Get started" form) ─────────────────────────
export interface LeadInput {
  name: string;
  phone: string;
  email: string;
  restaurant_name: string;
  city: string;
}

export interface LeadResponse {
  lead_id: number;
  message: string;
}

export async function createLead(input: LeadInput): Promise<LeadResponse> {
  const res = await axios.post<LeadResponse>(`${BASE}/leads`, input);
  return res.data;
}

export function base64ToArrayBuffer(b64: string): ArrayBuffer {
  const binary = atob(b64);
  const bytes  = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}