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
import type { HomePageData } from "@/lib/domain/types";

type HomePageProps = {
  data: HomePageData;
};

export function HomePage({ data }: HomePageProps) {
  return (
    <>
      <ConversionTopBar contact={data.contact} />
      <HeroSection />
      <QuickFacts />
      <BookingCTA />

      <ExperienceCategories />
      <RouteTimeline timeline={data.timeline} />
      <BookingCTA variant="warm" />

      <FeaturedJourneys journeys={data.featuredJourneys} />
      <HowItWorks />
      <BookingCTA />

      <BuildYourJourney />
      <StoriesFromTheRoad stories={data.stories} />
      <BookingCTA variant="warm" />

      <TrustSection />
      <FAQ />
      <BookingCTA />

      <HomeFooter />
      <FloatingActions contact={data.contact} />
    </>
  );
}