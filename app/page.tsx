import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { Navbar } from "@/components/Navbar";
import { WhatsComingSection } from "@/components/WhatsComingSection";
import { WhyDriveSection } from "@/components/WhyDriveSection";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/prixpack-config";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en-US",
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      parentOrganization: {
        "@type": "Organization",
        name: "PrixTrip",
      },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service`,
      name: SITE_NAME,
      serviceType: "Rush and after-hours truck-stop package delivery",
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      description:
        "PrixPack connects shippers who need rush and after-hours package delivery with truck drivers already travelling along suitable routes, with truck-stop handoffs.",
    },
  ],
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <HowItWorksSection />
        <WhyDriveSection />
        <WhatsComingSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
