import type { Metadata } from "next";

import { site, siteUrl, type Locale } from "@/content/site";

const descriptions = {
  en: "Portfolio of Jawad Hamdi Abduljawad, a Computer Science student in Jeddah building across data analysis, software, cybersecurity, embedded systems and technical communities.",
  ar: "الملف الشخصي لجواد حمدي عبد الجواد، طالب علوم حاسب في جدة يعمل في تحليل البيانات والبرمجيات والأمن السيبراني والأنظمة المضمنة والمجتمعات التقنية.",
} as const;

const titles = {
  en: `${site.name} — Data, software and systems`,
  ar: `${site.nameArabic} — بيانات وبرمجيات وأنظمة`,
} as const;

export function buildMetadata(locale: Locale): Metadata {
  const path = locale === "ar" ? "/ar" : "/";
  const pageUrl = `${siteUrl}${locale === "ar" ? "/ar" : ""}`;

  return {
    metadataBase: new URL(siteUrl),
    title: titles[locale],
    description: descriptions[locale],
    applicationName: locale === "ar" ? site.nameArabic : site.name,
    authors: [{ name: site.name, url: siteUrl }],
    creator: site.name,
    publisher: site.name,
    category: "technology",
    keywords: locale === "ar"
      ? ["جواد عبد الجواد", "علوم الحاسب", "تحليل البيانات", "تطوير البرمجيات", "الأمن السيبراني", "الأنظمة المضمنة", "جدة"]
      : ["Jawad Abduljawad", "computer science", "data analysis", "software development", "cybersecurity", "embedded systems", "Jeddah"],
    alternates: {
      canonical: path,
      languages: {
        "en-US": "/",
        "ar-SA": "/ar",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "profile",
      url: pageUrl,
      siteName: `${site.name} — Portfolio`,
      title: titles[locale],
      description: descriptions[locale],
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_SA"],
    },
    twitter: {
      card: "summary_large_image",
      title: titles[locale],
      description: descriptions[locale],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
