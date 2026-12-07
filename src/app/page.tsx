import { HomePageContent } from "@/components/home/HomePageContent";
import { siteConfig } from "@/data/site-config";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: siteConfig.legalName,
    url: siteConfig.baseUrl,
    sameAs: [siteConfig.instagramUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Chaudhary Ranbir Singh University (CRSU)",
      addressLocality: "Jind",
      addressRegion: "Haryana",
      addressCountry: "IN",
    },
    servesCuisine: ["Indian", "Chinese", "Pizza", "Sandwiches", "Tea & Coffee"],
    acceptsReservations: false,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageContent />
    </>
  );
}
