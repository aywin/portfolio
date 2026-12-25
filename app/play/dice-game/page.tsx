import type { Metadata } from "next";
import { Contact, Header } from "@/components/chrome";
import { DiceGame } from "@/components/dice-game";
import { projects } from "@/lib/projects";

const p = projects.dice;
export const metadata: Metadata = { title: p.title, description: p.summary, alternates: { canonical: p.href } };

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <div className="wrap pt-10 pb-10 md:pt-16">
          <h1 className="max-w-[24ch] text-[2.4rem] md:text-6xl">{p.title}</h1>
          <p className="mt-5 max-w-2xl text-lg md:text-xl">
            Six stations in a row, each able to move 3.5 items a day on average. You would expect 3.5 finished items a day. Run it and see.
          </p>
        </div>
        <DiceGame />
        <article className="wrap">
          <div className="prose">
            <h2>What happens</h2>
            <p>A station can only move what is waiting in front of it. A bad day starves the next station, and that lost output never comes back. A good day adds little, because the next station cannot always absorb it. Delays travel down the line, gains do not.</p>
            <h2>What to try</h2>
            <p>Run 20 days with stations that move 1 to 6 items, then switch to 3 or 4. The average capacity is the same in both cases. The gap shrinks because the variation shrinks.</p>
            <h2>What it says to a manager</h2>
            <p>Asking every station to work at full average capacity does not deliver that average. Two levers do better: reduce variation, or protect the constraint, with a buffer of stock in front of it and spare capacity at the other stations. This is the core of Goldratt&apos;s Theory of Constraints.</p>
            <h2>Where it comes from</h2>
            <p>I worked on a 2D version in Python with a team at Centrale Lyon, shown to partners at a supply chain day in November 2026. This page is a separate version written in TypeScript.</p>
          </div>
        </article>
      </main>
      <Contact />
    </>
  );
}
