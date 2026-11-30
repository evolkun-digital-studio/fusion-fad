import type { Metadata } from "next";
import JournalList from "@/components/JournalList";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Journal" };

export default function JournalPage() {
  return (
    <>
      <section className="container page-head">
        <p className="eyebrow">Every story</p>
        <Reveal as="h1" className="display h1" trigger="load" delay={0.2}>
          The <span className="italic">journal</span>
        </Reveal>
      </section>
      <JournalList />
    </>
  );
}
