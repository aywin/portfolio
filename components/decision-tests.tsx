const runs = [
  { name: "First run", right: 48, total: 53 },
  { name: "With the shared glossary", right: 52, total: 53 },
  { name: "With more situations", right: 60, total: 60 },
];

/** One square per tested situation. Red marks a wrong decision. */
export function DecisionTests() {
  return (
    <figure className="wide bg-mist p-5 md:p-8">
      <p className="!mb-5 max-w-xl"><span className="font-semibold">One square is one situation.</span> <span className="font-semibold text-error">Red is a wrong decision.</span></p>
      <dl className="grid gap-6">
        {runs.map((r) => (
          <div key={r.name} className="grid gap-x-8 gap-y-2 md:grid-cols-[13rem_1fr_7rem] md:items-center">
            <dt className="font-semibold">{r.name}</dt>
            <dd className="flex flex-wrap gap-1" aria-hidden="true">
              {Array.from({ length: r.total }, (_, i) => <span key={i} className={`size-3.5 ${i < r.right ? "bg-ink" : "bg-error"}`} />)}
            </dd>
            <dd className="num md:text-right"><span className="font-serif text-2xl">{r.right}</span> of {r.total}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-6 text-base text-slate">Three of the runs made on 22 November 2026. Two more situations were skipped in each run.</figcaption>
    </figure>
  );
}
