import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { FeatureSection } from "@/components/FeatureSection";
import { ColonyVision } from "@/components/ColonyVision";
import { ProgressionSection } from "@/components/ProgressionSection";
import { RoadmapSection } from "@/components/RoadmapSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <div className="hairline mx-auto max-w-7xl" />
        <FeatureSection />
        <ColonyVision />
        <ProgressionSection />
        <RoadmapSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
