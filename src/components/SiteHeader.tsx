import { ArrowUpRight, MenuMark, MotionMark, ThemeMark } from "./Icons";
import {
  interfaceCopy,
  localize,
  navItems,
  site,
  type Locale,
} from "@/content/site";

export function SiteHeader({ locale }: Readonly<{ locale: Locale }>) {
  const otherLocale = locale === "en" ? "ar" : "en";
  const otherPath = locale === "en" ? "/ar" : "/";

  return (
    <header className="site-header" data-site-header>
      <div className="site-header__inner shell">
        <a className="wordmark" href="#top" aria-label={`${site.name} — ${localize(interfaceCopy.backToTop, locale)}`}>
          <span className="wordmark__name">{locale === "ar" ? "جواد" : "JAWAD"}</span>
          <span className="wordmark__descriptor">
            {locale === "ar" ? "أمن سيبراني · LINUX · عتاد" : "SECURITY · LINUX · HARDWARE"}
          </span>
        </a>

        <nav className="desktop-nav" aria-label={locale === "ar" ? "التنقل الرئيسي" : "Primary navigation"}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {localize(item.label, locale)}
            </a>
          ))}
        </nav>

        <div className="preference-controls" role="group" aria-label={locale === "ar" ? "تفضيلات الصفحة" : "Page preferences"}>
          <a
            className="preference-control language-control"
            href={otherPath}
            lang={otherLocale}
            hrefLang={otherLocale}
            aria-label={localize(interfaceCopy.language, locale)}
          >
            {otherLocale.toUpperCase()}
          </a>
          <button
            className="preference-control icon-control"
            type="button"
            data-theme-toggle
            aria-label={localize(interfaceCopy.theme, locale)}
            aria-pressed="false"
          >
            <ThemeMark />
          </button>
          <button
            className="preference-control icon-control"
            type="button"
            data-motion-toggle
            data-label-reduce={localize(interfaceCopy.motion, locale)}
            data-label-restore={localize(interfaceCopy.motionActive, locale)}
            aria-label={localize(interfaceCopy.motion, locale)}
            aria-pressed="false"
          >
            <MotionMark />
          </button>
        </div>

        <details className="mobile-menu" data-mobile-menu>
          <summary
            aria-label={localize(interfaceCopy.openMenu, locale)}
            data-label-open={localize(interfaceCopy.openMenu, locale)}
            data-label-close={localize(interfaceCopy.closeMenu, locale)}
          >
            <span>{localize(interfaceCopy.menu, locale)}</span>
            <MenuMark />
          </summary>
          <nav aria-label={locale === "ar" ? "تنقل الهاتف" : "Mobile navigation"}>
            {navItems.map((item) => (
              <a key={item.href} href={item.href} data-menu-link>
                <span>{localize(item.label, locale)}</span>
                <ArrowUpRight />
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
