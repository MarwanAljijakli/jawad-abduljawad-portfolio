import type { Metadata } from "next";

import { site, siteUrl, type Locale } from "@/content/site";

const descriptions = {
  en: "Cybersecurity, Linux and embedded-hardware portfolio featuring hands-on network and web assessment plus embedded and flight-control builds.",
  ar: "ملف في الأمن السيبراني وأنظمة Linux والعتاد المضمن، يعرض تقييمًا عمليًا للشبكات وتطبيقات الويب إلى جانب بناء الأنظمة المضمنة والتحكم بالطيران.",
} as const;

const titles = {
  en: `${site.name} — Cybersecurity & Embedded Systems`,
  ar: `${site.nameArabic} — الأمن السيبراني والأنظمة المضمنة`,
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
      ? ["جواد عبد الجواد", "الأمن السيبراني", "اختبار الاختراق", "تحليل الشبكات", "Linux", "Kali Linux", "الأنظمة المضمنة", "العتاد", "جدة"]
      : ["Jawad Abduljawad", "cybersecurity", "penetration testing", "network analysis", "Linux", "Kali Linux", "embedded systems", "hardware", "Jeddah"],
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
