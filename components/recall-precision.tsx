/** 18 of 20 found is 90% recall. 18 right among 21 produced is 86%, close to the measured 85%. */
export function RecallPrecision() {
  const cells = Array.from({ length: 23 }, (_, i) => (i < 18 ? "right" : i < 20 ? "missed" : "extra"));
  return (
    <figure className="wide bg-mist p-5 md:p-8">
      <p className="!mb-5 max-w-xl"><span className="font-semibold">What those rates mean</span> for a process whose reference holds 20 elements.</p>
      <div className="flex flex-wrap gap-1.5" aria-hidden="true">
        {cells.map((c, i) => (
          <span key={i} className={`h-11 w-7 md:h-14 md:w-9 ${c === "right" ? "bg-ink" : c === "missed" ? "border-2 border-dashed border-error" : "bg-error"}`} />
        ))}
      </div>
      <ul className="!mt-5 !mb-0 flex !list-none flex-wrap gap-x-8 gap-y-2 !p-0">
        <li className="flex items-center gap-2"><span className="size-4 bg-ink" />18 found and right</li>
        <li className="flex items-center gap-2"><span className="size-4 border-2 border-dashed border-error" />2 missed</li>
        <li className="flex items-center gap-2"><span className="size-4 bg-error" />3 added by mistake</li>
      </ul>
      <figcaption className="mt-5 text-base text-slate">Illustration rounded to whole elements, not one of the ten procedures.</figcaption>
    </figure>
  );
}
