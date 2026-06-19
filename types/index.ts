export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export type DestinationRegion =
  | "central-asia"
  | "china"
  | "iran"
  | "caucasus"
  | "middle-east";

export type Destination = {
  id: string;
  slug: string;
  name: string;
  region: DestinationRegion;
  tagline: string;
  description: string;
  imageAlt: string;
  highlights: string[];
};

export type TourDuration = {
  days: number;
  nights: number;
};

export type TourDifficulty = "gentle" | "moderate" | "adventurous";

export type Tour = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  destinationSlugs: string[];
  duration: TourDuration;
  difficulty: TourDifficulty;
  summary: string;
  imageAlt: string;
};

export type ExperienceCategory =
  | "culture"
  | "landscape"
  | "craft"
  | "cuisine"
  | "history";

export type Experience = {
  id: string;
  slug: string;
  title: string;
  category: ExperienceCategory;
  location: string;
  description: string;
  imageAlt: string;
};

export type Story = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  readTimeMinutes: number;
  imageAlt: string;
};

export type JourneyStepType =
  | "destination"
  | "experience"
  | "duration"
  | "travel-style";

export type JourneyStep = {
  id: string;
  type: JourneyStepType;
  title: string;
  description: string;
  order: number;
};

export type ContactInquiryType =
  | "general"
  | "tour"
  | "custom-journey"
  | "press";

export type SiteConfig = {
  name: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
};