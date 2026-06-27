import type { Metadata } from "next";
import { PortfolioPage } from "@/components/public/portfolio-page";
import { getPublicPortfolio } from "@/lib/public-data";
import { absoluteUrl } from "@/lib/utils";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPublicPortfolio().catch(() => null);
  const seo = data?.seo;
  const ogImage = seo?.ogImage
    ? seo.ogImage.startsWith("/")
      ? absoluteUrl(seo.ogImage)
      : seo.ogImage
    : undefined;

  return {
    title: seo?.title ?? "Personal Portfolio",
    description:
      seo?.description ??
      "An Apple-inspired personal portfolio powered by a lightweight CMS.",
    keywords: seo?.keywords,
    alternates: {
      canonical: seo?.canonicalUrl ?? absoluteUrl("/"),
    },
    robots: seo?.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: seo?.title ?? "Personal Portfolio",
      description: seo?.description,
      images: ogImage ? [ogImage] : undefined,
      url: seo?.canonicalUrl ?? absoluteUrl("/"),
    },
  };
}

export default async function HomePage() {
  const data = await getPublicPortfolio();
  return <PortfolioPage data={data} />;
}
