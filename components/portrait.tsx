import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { site } from "@/lib/site";

/** Drop a file at public/portrait.jpg and it appears beside the name, at the next build. */
export function Portrait() {
  if (!existsSync(join(process.cwd(), "public/portrait.jpg"))) return null;
  return <Image src="/portrait.jpg" alt={site.name} width={580} height={740} priority className="h-56 w-44 rounded-md object-cover md:h-[23rem] md:w-72" />;
}
