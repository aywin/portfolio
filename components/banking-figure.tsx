import type { Lang } from "@/lib/site";

const text = {
  fr: { bank: "Banque", customer: "Accord du client", api: "API", services: ["Agrégation de comptes", "Initiation de paiement", "Aide à la décision de crédit"], note: "Principe de l’Open Banking : le client autorise un tiers à accéder à ses données ou à ses paiements." },
  en: { bank: "Bank", customer: "Customer consent", api: "API", services: ["Account aggregation", "Payment initiation", "Credit decision support"], note: "How Open Banking works: the customer lets a third party access data or payments." },
};

export function BankingFigure({ lang }: { lang: Lang }) {
  const t = text[lang];
  return (
    <figure>
      <div className="grid items-center gap-4 md:grid-cols-[1fr_4rem_1fr_4rem_1.3fr] md:gap-0">
        <div className="flex h-24 items-center justify-center bg-ink font-bold tracking-tight text-3xl text-paper md:h-48">{t.bank}</div>
        <div className="mx-auto h-5 w-0.5 bg-ink md:h-0.5 md:w-full" />
        <div className="flex h-24 flex-col items-center justify-center border-2 border-error bg-mist md:h-48">
          <span className="font-bold tracking-tight text-4xl text-error">{t.api}</span><span className="mt-1">{t.customer}</span>
        </div>
        <div className="mx-auto h-5 w-0.5 bg-ink md:h-0.5 md:w-full" />
        <ul className="grid gap-2 border-ink md:border-l-2 md:pl-4">
          {t.services.map((s) => <li key={s} className="flex min-h-14 items-center bg-mist px-4 font-semibold">{s}</li>)}
        </ul>
      </div>
      <figcaption className="mt-4 text-slate">{t.note}</figcaption>
    </figure>
  );
}
