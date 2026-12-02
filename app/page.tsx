import Hero from "@/components/home/Hero";
import Statement from "@/components/home/Statement";
import Services from "@/components/home/Services";
import Why from "@/components/home/Why";
import BoardPreview from "@/components/home/BoardPreview";
import Manifesto from "@/components/home/Manifesto";
import CoverStory from "@/components/home/CoverStory";
import JournalGrid from "@/components/home/JournalGrid";
import Band from "@/components/home/Band";
import Newsletter from "@/components/home/Newsletter";
import { getPublishedArticles } from "@/lib/content";

export default async function Home() {
  const articles = await getPublishedArticles();
  return (
    <>
      <Hero />
      {/* <Statement /> */}
      <Services />
      <Manifesto />
      <Why />
      <BoardPreview />
      <CoverStory />
      <JournalGrid articles={articles} />
      <Band />
      <Newsletter />
    </>
  );
}
