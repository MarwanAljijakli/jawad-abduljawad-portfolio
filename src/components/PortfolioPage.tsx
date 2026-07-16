import { CapabilitiesSection } from "./CapabilitiesSection";
import { ContactSection } from "./ContactSection";
import { HeroSection } from "./HeroSection";
import { LeadershipSection } from "./LeadershipSection";
import { LearningSection } from "./LearningSection";
import { RecognitionSection } from "./RecognitionSection";
import { SelectedWorkSection } from "./SelectedWorkSection";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { interfaceCopy, localize, site, siteUrl, type Locale } from "@/content/site";

function structuredData(locale: Locale) {
  const pageUrl = `${siteUrl}${locale === "ar" ? "/ar" : ""}`;
  const personId = `${siteUrl}/#jawad`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        alternateName: site.nameArabic,
        email: `mailto:${site.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jeddah",
        },
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: "King Abdulaziz University",
        },
        sameAs: Object.values(site.social),
        knowsAbout: [
          "Cybersecurity",
          "Penetration testing",
          "Network analysis",
          "Linux security",
          "Embedded systems",
          "Hardware integration",
          "Robotics",
          "Software automation",
        ],
        url: pageUrl,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${site.name} — Portfolio`,
        inLanguage: ["en", "ar"],
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profile`,
        url: pageUrl,
        name: locale === "ar" ? `ملف ${site.nameArabic}` : `${site.name} — Portfolio`,
        inLanguage: locale,
        mainEntity: { "@id": personId },
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
    ],
  };
}

export function PortfolioPage({ locale }: Readonly<{ locale: Locale }>) {
  const jsonLd = JSON.stringify(structuredData(locale)).replace(/</g, "\\u003c");

  return (
    <>
      <a className="skip-link" href="#main-content">{localize(interfaceCopy.skip, locale)}</a>
      <SiteHeader locale={locale} />
      <main id="main-content">
        <HeroSection locale={locale} />
        <SelectedWorkSection locale={locale} />
        <CapabilitiesSection locale={locale} />
        <LeadershipSection locale={locale} />
        <RecognitionSection locale={locale} />
        <LearningSection locale={locale} />
        <ContactSection locale={locale} />
      </main>
      <SiteFooter locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </>
  );
}
