export type Locale = "en" | "ar";

export type LocalizedText = Readonly<{
  en: string;
  ar: string;
}>;

export const text = (en: string, ar: string): LocalizedText => ({ en, ar });

export const localize = (value: LocalizedText, locale: Locale) => value[locale];

const normalizeUrl = (value: string) => value.replace(/\/$/, "");

const configuredUrl =
  process.env.SITE_URL ??
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://jawad-hamdi-abduljawad.vercel.app");

export const siteUrl = normalizeUrl(configuredUrl);

export const site = {
  name: "Jawad Hamdi Abduljawad",
  nameArabic: "جواد حمدي عبد الجواد",
  shortName: "JHA",
  email: "jawadhamdiabduljawad@gmail.com",
  location: text("Jeddah", "جدة"),
  role: text(
    "Computer Science student building across data, software and systems",
    "طالب علوم حاسب يعمل عبر البيانات والبرمجيات والأنظمة",
  ),
  social: {
    github: "https://github.com/JawadAbduljawad",
    linkedin: "https://www.linkedin.com/in/jawad-abduljawad-61834a1b0/",
    tryHackMe: "https://tryhackme.com/p/JawadAbduljawad",
    flagYard: "https://flagyard.com/profile/TerminalJ",
  },
} as const;

export const localePath = (locale: Locale) => (locale === "ar" ? "/ar" : "/");

export const navItems = [
  { href: "#work", label: text("Work", "الأعمال") },
  { href: "#range", label: text("Range", "المجالات") },
  { href: "#leadership", label: text("Leadership", "القيادة") },
  { href: "#recognition", label: text("Recognition", "الإنجازات") },
  { href: "#contact", label: text("Contact", "التواصل") },
] as const;

export const interfaceCopy = {
  skip: text("Skip to main content", "الانتقال إلى المحتوى الرئيسي"),
  menu: text("Menu", "القائمة"),
  openMenu: text("Open navigation", "فتح قائمة التنقل"),
  closeMenu: text("Close navigation", "إغلاق قائمة التنقل"),
  theme: text("Change color theme", "تغيير نمط الألوان"),
  motion: text("Reduce background motion", "تقليل حركة الخلفيات"),
  motionActive: text("Restore background motion", "إعادة حركة الخلفيات"),
  language: text("View this page in Arabic", "عرض هذه الصفحة بالإنجليزية"),
  explore: text("Explore selected work", "استكشف الأعمال المختارة"),
  contact: text("Start a conversation", "ابدأ محادثة"),
  external: text("Opens in a new tab", "يفتح في علامة تبويب جديدة"),
  source: text("View source", "عرض المصدر"),
  package: text("View package", "عرض الحزمة"),
  backToTop: text("Back to top", "العودة إلى الأعلى"),
  current: text("Current", "مستمر"),
} as const;
