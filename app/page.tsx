import Hero from "@/components/home/Hero";
import Statement from "@/components/home/Statement";
import Services from "@/components/home/Services";
import BoardPreview from "@/components/home/BoardPreview";
import Manifesto from "@/components/home/Manifesto";
import CoverStory from "@/components/home/CoverStory";
import JournalGrid from "@/components/home/JournalGrid";
import Band from "@/components/home/Band";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Services />
      <BoardPreview />
      <Manifesto />
      <CoverStory />
      <JournalGrid />
      <Band />
      <Newsletter />
    </>
  );
}
