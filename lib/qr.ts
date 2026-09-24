import QRCode from "qrcode";

/**
 * Render `text` to a PNG data-URL QR code. Generated entirely client-side
 * (no network), themed to match the dark dashboard.
 */
export async function makeQR(text: string, size = 320): Promise<string> {
  return QRCode.toDataURL(text, {
    width: size,
    margin: 2,
    color: { dark: "#0c0a09", light: "#ffffff" },
    errorCorrectionLevel: "M",
  });
}

/**
 * The URL a table's QR code points at — opens the customer app scoped to that
 * table AND its restaurant, so the chat only ever retrieves that restaurant's
 * menu items.
 */
export function tableUrl(tableId: number, restaurantId: number): string {
  const origin =
    typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
  return `${origin}/chat?table=${tableId}&restaurant=${restaurantId}`;
}
