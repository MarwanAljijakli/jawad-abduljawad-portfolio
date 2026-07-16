import { ArrowUpRight } from "./Icons";
import { BackgroundVideo } from "./BackgroundVideo";
import { interfaceCopy, localize, site, text, type Locale } from "@/content/site";

const contactLinks = [
  { label: "GitHub", href: site.social.github },
  { label: "LinkedIn", href: site.social.linkedin },
  { label: "TryHackMe", href: site.social.tryHackMe },
  { label: "FlagYard", href: site.social.flagYard },
] as const;

export function ContactSection({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <section className="contact-section section section--cinematic" id="contact">
      <BackgroundVideo
        src="/media/contact.mp4"
        poster="/media/contact-poster.webp"
        className="contact-media"
      />
      <div className="shell contact-shell">
        <div className="contact-index" data-reveal>
          <span>07</span>
          <span>{localize(text("Contact", "التواصل"), locale)}</span>
        </div>
        <div className="contact-copy" data-reveal>
          <h2>{localize(text(
            "Bring me a security problem or a system that meets the physical world.",
            "شاركني تحديًا أمنيًا أو نظامًا يلتقي فيه الكود بالعتاد.",
          ), locale)}</h2>
          <p>{localize(text(
            "If the work begins with network traffic, a Linux shell or an embedded controller, email is the clearest place to start.",
            "إذا بدأ العمل من حركة شبكة، أو طرفية Linux، أو متحكم مضمن، فالبريد أوضح نقطة للبدء.",
          ), locale)}</p>
        </div>

        <a className="contact-email" href={`mailto:${site.email}`} data-reveal>
          <bdi>{site.email}</bdi>
          <ArrowUpRight />
        </a>

        <div className="contact-links" data-reveal>
          {contactLinks.map((link) => (
            <a href={link.href} key={link.href} target="_blank" rel="noopener noreferrer">
              <span>{link.label}</span>
              <ArrowUpRight />
              <span className="sr-only">{localize(interfaceCopy.external, locale)}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
