declare module "*.mdx" {
  import type { ComponentType } from "react";
  export const facts: [string, string][];
  const Body: ComponentType;
  export default Body;
}
