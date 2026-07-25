import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { FeatureSection } from "@/components/FeatureSection";
import { ColonyVision } from "@/components/ColonyVision";
import { ProgressionSection } from "@/components/ProgressionSection";
import { RoadmapSection } from "@/components/RoadmapSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { Footer } from "@/components/Footer";
import { SubscriptionConfirmation } from "@/components/SubscriptionConfirmation";

export default function Home() {
  return (
    <>
      <SubscriptionConfirmation />
      <Header />
      <main id="main">
        <Hero />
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
