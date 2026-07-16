import { ArrowUpRight, CheckMark } from "./Icons";
import { ProjectVisual } from "./ProjectVisual";
import { SectionHeader } from "./SectionHeader";
import { projects } from "@/content/profile";
import { interfaceCopy, localize, text, type Locale } from "@/content/site";

const projectOrder = {
  "offensive-security": 0,
  "racing-drone": 1,
  cryptoco: 2,
  "kau-gym": 3,
} satisfies Record<(typeof projects)[number]["id"], number>;

const orderedProjects = [...projects].sort((a, b) => projectOrder[a.id] - projectOrder[b.id]);

export function SelectedWorkSection({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <section className="work-section section" id="work">
      <div className="shell">
        <SectionHeader
          locale={locale}
          index="02"
          label={text("Security & systems work", "أعمال الأمن والأنظمة")}
          title={text(
            "Evidence from the terminal to the hardware bench.",
            "خبرة عملية من الطرفية إلى منصة العتاد.",
          )}
          summary={text(
            "Security assessment leads the portfolio. Linux, automation and embedded hardware show how Jawad reads systems beyond a checklist.",
            "يقود التقييم الأمني هذا الملف؛ ويُظهر Linux والأتمتة والعتاد المضمن كيف يقرأ جواد الأنظمة بما يتجاوز القوائم الجاهزة.",
          )}
          tone="dark"
        />

        <div className="project-list">
          {orderedProjects.map((project) => (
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
