import { general } from "@/lib/content";
import { card } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = "Aymar Ouedraogo, Data Scientist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() { return card(site.name, general.title.en); }
