"use client";

import { track } from "@vercel/analytics";
import type { AnchorHTMLAttributes } from "react";

/** Counts CV downloads and contact clicks. External links and PDFs open in a new tab. */
export function TrackedLink({ event, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { event: string }) {
  const away = !props.href?.startsWith("mailto:");
  return <a {...props} {...(away ? { target: "_blank", rel: "noopener" } : {})} onClick={() => track(event)} />;
}
