import { home } from "@/lib/lenses";
import { card } from "@/lib/og";

export const alt = "Aymar Ouedraogo, Data Scientist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() { return card(home.headline); }
