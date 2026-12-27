"use client";

import Link from "next/link";
import { useState } from "react";
import { projects, ui, type Slug } from "@/lib/content";
import { projectPath, type Lang } from "@/lib/site";
import { Visual } from "./visuals";

/** The demos, one tab each, at the top of the home page. */
export function DemoConsole({ slugs, lang }: { slugs: Slug[]; lang: Lang }) {
  const [on, setOn] = useState(slugs[0]);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <p className="mr-2 w-full font-semibold sm:w-auto">{ui.try[lang]}</p>
        <div role="tablist" aria-label={ui.try[lang]} className="flex flex-wrap gap-2">
          {slugs.map((s) => (
            <button key={s} role="tab" id={`tab-${s}`} aria-selected={on === s} aria-controls="demo" onClick={() => setOn(s)}
              className={`min-h-11 cursor-pointer rounded-full border px-4 font-semibold ${on === s ? "border-accent bg-accent text-white" : "border-line bg-white hover:bg-mist"}`}>
              {projects[s].tab[lang]}
            </button>
          ))}
        </div>
      </div>
      <div id="demo" role="tabpanel" aria-labelledby={`tab-${on}`} className={`panel panel-${on} mt-4 p-4 sm:p-6 md:p-8`}>
        <Visual slug={on} lang={lang} />
        <p className="mt-4"><Link href={projectPath(lang, on)} className="link inline-block py-1">{ui.see[lang]}</Link></p>
      </div>
    </div>
  );
}
