import { ArrowDown } from "./Icons";
import { site, localize, interfaceCopy, type Locale } from "@/content/site";

export function SiteFooter({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <a href="#top" className="footer-mark" aria-label={localize(interfaceCopy.backToTop, locale)}>
          <span>J</span><i /><span>A</span>
        </a>
        <p>© {new Date().getFullYear()} {locale === "ar" ? site.nameArabic : site.name}</p>
        <a href="#top" className="footer-top">
          {localize(interfaceCopy.backToTop, locale)}
          <ArrowDown />
        </a>
      </div>
    </footer>
  );
}
