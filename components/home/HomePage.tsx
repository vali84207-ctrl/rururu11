import { BookingCTA } from "@/components/home/BookingCTA";
import { BuildYourJourney } from "@/components/home/BuildYourJourney";
import { ConversionTopBar } from "@/components/home/ConversionTopBar";
import { ExperienceCategories } from "@/components/home/ExperienceCategories";
import { FAQ } from "@/components/home/FAQ";
import { FeaturedJourneys } from "@/components/home/FeaturedJourneys";
import { FloatingActions } from "@/components/home/FloatingActions";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HowItWorks } from "@/components/home/HowItWorks";
import { QuickFacts } from "@/components/home/QuickFacts";
import { RouteTimeline } from "@/components/home/RouteTimeline";
import { StoriesFromTheRoad } from "@/components/home/StoriesFromTheRoad";
import { TrustSection } from "@/components/home/TrustSection";

export function HomePage() {
  return (
    <>
      <ConversionTopBar />
      <HeroSection />
      <QuickFacts />
      <BookingCTA />

      <ExperienceCategories />
      <RouteTimeline />
      <BookingCTA variant="warm" />

      <FeaturedJourneys />
      <HowItWorks />
      <BookingCTA />

      <BuildYourJourney />
      <StoriesFromTheRoad />
      <BookingCTA variant="warm" />

      <TrustSection />
      <FAQ />
      <BookingCTA />

      <HomeFooter />
      <FloatingActions />
    </>
  );
}