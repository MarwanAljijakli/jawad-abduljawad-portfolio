import { ArrowDown, ArrowUpRight } from "./Icons";
import { BackgroundVideo } from "./BackgroundVideo";
import { hero, proofPoints } from "@/content/profile";
import { interfaceCopy, localize, site, type Locale } from "@/content/site";

export function HeroSection({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <section className="hero-section" id="top">
      <BackgroundVideo
        src="/media/systems-field.mp4"
        poster="/media/systems-field-poster.webp"
        className="hero-media"
        eager
      />
      <div className="hero-grid" aria-hidden="true" />
      <svg className="hero-flightline" viewBox="0 0 900 760" fill="none" aria-hidden="true">
        <path d="M-30 705C115 670 122 475 278 490c164 16 155 193 308 130 119-49 97-233 310-315" />
        <circle cx="278" cy="490" r="7" />
        <circle cx="586" cy="620" r="7" />
      </svg>

      <div className="hero-inner shell">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="hero-kicker__line" />
            <span>{localize(hero.eyebrow, locale)}</span>
          </div>
          <p className="hero-name">{locale === "ar" ? site.nameArabic : site.name}</p>
          <h1>{localize(hero.title, locale)}</h1>
          <p className="hero-summary">{localize(hero.summary, locale)}</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#work">
              <span>{localize(interfaceCopy.explore, locale)}</span>
              <ArrowDown />
            </a>
            <a className="button button--ghost" href={`mailto:${site.email}`}>
              <span>{localize(interfaceCopy.contact, locale)}</span>
              <ArrowUpRight />
            </a>
          </div>
        </div>

        <div className="hero-status">
          <span className="hero-status__dot" />
          <span>{localize(hero.status, locale)}</span>
        </div>

        <div className="hero-proof" aria-label={locale === "ar" ? "أبرز الحقائق" : "Key proof points"}>
          {proofPoints.map((point) => (
            <article key={point.label.en} data-reveal>
              <strong>{point.value}</strong>
              <div>
                <span>{localize(point.label, locale)}</span>
                <small>{localize(point.detail, locale)}</small>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
