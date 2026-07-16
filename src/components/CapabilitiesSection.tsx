import { SectionHeader } from "./SectionHeader";
import { capabilities } from "@/content/profile";
import { localize, text, type Locale } from "@/content/site";

export function CapabilitiesSection({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <section className="capabilities-section section" id="range">
      <div className="capability-flightpath" aria-hidden="true">
        <svg viewBox="0 0 1440 760" preserveAspectRatio="none">
          <path d="M-40 640C210 680 250 110 555 240s250 470 520 300 245-410 430-320" />
        </svg>
      </div>
      <div className="shell">
        <SectionHeader
          locale={locale}
          index="03"
          label={text("Security toolkit", "العدة الأمنية")}
          title={text("Built for reconnaissance, analysis and hardware control.", "عدة تقنية للاستطلاع والتحليل والتحكم بالعتاد.")}
          summary={text(
            "Security and systems come first. Software and data support the investigation, automation and reporting around them.",
            "الأمن والأنظمة هما الأساس؛ وتدعم البرمجة والبيانات أعمال الفحص والأتمتة والتوثيق.",
          )}
        />

        <div className="capability-grid">
          {capabilities.map((capability, index) => (
            <article className="capability-card" key={capability.code} data-reveal>
              <div className="capability-card__head">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{capability.code}</span>
              </div>
              <h3>{localize(capability.title, locale)}</h3>
              <p>{localize(capability.summary, locale)}</p>
              <ul>
                {capability.tools.map((tool) => {
                  const value = typeof tool === "string" ? tool : localize(tool, locale);
                  return <li key={typeof tool === "string" ? tool : tool.en}>{value}</li>;
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
