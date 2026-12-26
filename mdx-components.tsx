import type { MDXComponents } from "mdx/types";
import { BearingLab } from "@/components/bearing-lab";
import { DecisionTests } from "@/components/decision-tests";
import { Pipeline } from "@/components/pipeline";
import { RecallPrecision } from "@/components/recall-precision";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...components, BearingLab, DecisionTests, Pipeline, RecallPrecision };
}
