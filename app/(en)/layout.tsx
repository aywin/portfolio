import "@/app/globals.css";
import { baseMetadata, Document } from "@/lib/document";

export const metadata = baseMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="en">{children}</Document>;
}
