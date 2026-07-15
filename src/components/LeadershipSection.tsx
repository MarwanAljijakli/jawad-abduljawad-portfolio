import { SectionHeader } from "./SectionHeader";
import { leadership } from "@/content/profile";
import { interfaceCopy, localize, text, type Locale } from "@/content/site";

export function LeadershipSection({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <section className="leadership-section section" id="leadership">
      <div className="shell">
        <SectionHeader
          locale={locale}
          index="04"
          label={text("Leadership", "القيادة")}
          title={text("Leadership is another way I build.", "القيادة عندي طريقة أخرى للبناء.")}
          summary={text(
            "Two current technical-community roles, both focused on making workshops, projects and events move from an idea into action.",
            "دوران حاليان في قيادة مجتمعات تقنية، يركزان على تحويل ورش العمل والمشاريع والفعاليات من فكرة إلى تنفيذ.",
          )}
        />

        <div className="leadership-grid">
          {leadership.map((role, index) => (
            <article className="leadership-card" key={role.organization} data-reveal>
              <div className="leadership-card__meta">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{localize(interfaceCopy.current, locale)}</span>
              </div>
              <p className="leadership-org">{role.organization}</p>
              <h3>{localize(role.role, locale)}</h3>
              <p className="leadership-period">{localize(role.period, locale)}</p>
              <p className="leadership-summary">{localize(role.summary, locale)}</p>
              <div className="leadership-card__signal" aria-hidden="true"><i /><i /><i /><i /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
