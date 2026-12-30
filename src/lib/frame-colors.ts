import type { ProductSummary } from "@/lib/types";

/** Warna ilustrasi kacamata; variabelnya di globals.css menyesuaikan tema. */
export const FRAME_COLOR: Record<ProductSummary["frameColor"], string> = {
  black: "var(--frame-black)",
  gold: "#c9a96e",
  tortoise: "var(--frame-tortoise)",
  silver: "var(--frame-silver)",
  navy: "var(--frame-dark)",
  rose: "var(--frame-dark)",
  olive: "var(--frame-dark)",
};
