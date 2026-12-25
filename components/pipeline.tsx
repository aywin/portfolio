const steps = [
  { name: "Sources", text: "Documents, PDFs, images, COBOL and WinDev code" },
  { name: "Orchestrator", text: "Routes each request to the right agent, and switches model if one fails" },
  { name: "Agents", text: "Generation, regulatory analysis, pain points" },
  { name: "Validated JSON", text: "Rule-based checks before anything is drawn" },
  { name: "BPMN map", text: "Reviewed by a person" },
];

export function Pipeline() {
  return (
    <ol className="wide !list-none !p-0 md:grid md:grid-cols-5">
      {steps.map((s, i) => (
        <li key={s.name} className="relative !mb-0 border-l-2 border-ink pb-6 pl-5 md:border-t-2 md:border-l-0 md:pt-5 md:pr-5 md:pb-0 md:pl-0">
          <span className={`absolute -top-0.5 -left-[7px] size-3 rounded-full border-2 border-ink md:-top-[7px] md:left-0 ${i === steps.length - 1 ? "bg-ink" : "bg-paper"}`} />
          <p className="!mb-1 font-semibold leading-tight">{s.name}</p>
          <p className="!mb-0 text-base text-slate">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
