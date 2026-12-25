import Link from "next/link";
import { Contact, Header } from "@/components/chrome";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap py-20">
        <h1 className="text-5xl">This page does not exist.</h1>
        <p className="mt-5">The link may be old. The projects are all on the <Link className="link" href="/">home page</Link>.</p>
      </main>
      <Contact />
    </>
  );
}
