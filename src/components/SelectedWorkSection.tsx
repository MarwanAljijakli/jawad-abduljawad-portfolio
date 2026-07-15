import { ArrowUpRight, CheckMark } from "./Icons";
import { ProjectVisual } from "./ProjectVisual";
import { SectionHeader } from "./SectionHeader";
import { projects } from "@/content/profile";
import { interfaceCopy, localize, text, type Locale } from "@/content/site";

export function SelectedWorkSection({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <section className="work-section section" id="work">
      <div className="shell">
        <SectionHeader
          locale={locale}
          index="02"
          label={text("Selected work", "أعمال مختارة")}
          title={text(
            "Software, data and hardware—with the same standard: make it work.",
            "برمجيات وبيانات وعتاد، بمعيار واحد: أن يعمل كل شيء فعلًا.",
          )}
          summary={text(
            "These projects show the range: a university product, a public Python package and a physical flight system.",
            "هذه المشاريع توضح النطاق: منتج جامعي، وحزمة Python عامة، ونظام طيران مادي.",
          )}
          tone="dark"
        />

        <div className="project-list">
          {projects.map((project) => (
            <article className={`project-row project-row--${project.visual}`} key={project.id} data-reveal>
              <div className="project-row__visual">
                <span className="project-row__index">{project.index}</span>
                <ProjectVisual variant={project.visual} />
              </div>
              <div className="project-row__content">
                <p className="project-kind">{localize(project.kind, locale)}</p>
                <h3>{localize(project.title, locale)}</h3>
                <p className="project-summary">{localize(project.summary, locale)}</p>
                <ul className="project-bullets">
                  {project.bullets.map((bullet) => (
                    <li key={bullet.en}>
                      <CheckMark />
                      <span>{localize(bullet, locale)}</span>
                    </li>
                  ))}
                </ul>
                <div className="project-tags" aria-label={locale === "ar" ? "تقنيات ومجالات" : "Technologies and domains"}>
                  {project.tags.map((tag) => <span key={tag.en}>{localize(tag, locale)}</span>)}
                </div>
                {"links" in project ? (
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a href={link.href} key={link.href} target="_blank" rel="noopener noreferrer">
                        <span>{localize(link.label, locale)}</span>
                        <ArrowUpRight />
                        <span className="sr-only">{localize(interfaceCopy.external, locale)}</span>
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
