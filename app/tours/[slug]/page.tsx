import { TourDetailView } from "@/components/tours/detail/TourDetailView";
import {
  getSimilarTours,
  getTourBySlug,
  getTourSlugs,
} from "@/lib/tours/queries";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getTourSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);

  if (!tour) {
    return { title: "Journey not found" };
  }

  return {
    title: tour.title,
    description: tour.summary,
  };
}

export default async function TourDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  const similarTours = await getSimilarTours(slug);

  return <TourDetailView tour={tour} similarTours={similarTours} />;
}