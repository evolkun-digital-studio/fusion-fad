import Hero from "@/components/home/Hero";
import Statement from "@/components/home/Statement";
import CoverStory from "@/components/home/CoverStory";
import Lookbook from "@/components/home/Lookbook";
import Manifesto from "@/components/home/Manifesto";
import JournalGrid from "@/components/home/JournalGrid";
import Band from "@/components/home/Band";
import TheEdit from "@/components/home/TheEdit";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <CoverStory />
      <Lookbook />
      <Manifesto />
      <JournalGrid />
      <Band />
      <TheEdit />
      <Newsletter />
    </>
  );
}
