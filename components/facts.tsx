import type { Project } from "@/lib/content";
import type { Lang } from "@/lib/site";

export function Facts({ facts, lang }: { facts: NonNullable<Project["facts"]>; lang: Lang }) {
  return (
    <dl className="num flex flex-wrap gap-x-8 gap-y-3">
      {facts.map((f) => (
        <div key={f.label.en} className="flex flex-col-reverse">
          <dt className="text-slate">{f.label[lang]}</dt>
          <dd className="text-2xl font-bold md:text-[1.75rem]">{f.value[lang]}</dd>
        </div>
      ))}
    </dl>
  );
}
