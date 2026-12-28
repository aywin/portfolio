import type { Slug } from "@/lib/content";
import type { Lang } from "@/lib/site";
import { BankingFigure } from "./banking-figure";
import { BearingLab } from "./bearing-lab";
import { ClimateLab } from "./climate-lab";
import { DeliveryLab } from "./delivery-lab";
import { DiceGame } from "./dice-game";
import { ProcessLab } from "./process-lab";

const visuals: Record<Slug, (p: { lang: Lang }) => React.ReactNode> = {
  aiguebelle: DeliveryLab,
  processmate: ProcessLab,
  bearings: BearingLab,
  "open-banking": BankingFigure,
  goldratt: DiceGame,
  climate: ClimateLab,
};

export function Visual({ slug, lang }: { slug: Slug; lang: Lang }) {
  const V = visuals[slug];
  return <V lang={lang} />;
}
