import { BackgroundVideo } from "./BackgroundVideo";
import { SectionHeader } from "./SectionHeader";
import { learning } from "@/content/profile";
import { localize, text, type Locale } from "@/content/site";

export function LearningSection({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <section className="learning-section section section--cinematic" id="learning">
      <BackgroundVideo
        src="/media/learning.mp4"
        poster="/media/learning-poster.webp"
        className="learning-media"
      />
      <div className="shell cinematic-shell">
        <SectionHeader
          locale={locale}
          index="06"
          label={text("Education & training", "التعليم والتدريب")}
          title={text("The field changes. The learning does not stop.", "المجال يتغير، والتعلّم لا يتوقف.")}
          summary={text(
            "Current study is shown as current study—no inflated certificates, no blurred status.",
            "تُعرض الدراسة الحالية كما هي: بلا شهادات مضخمة أو حالات غير واضحة.",
          )}
          tone="dark"
        />

        <div className="learning-timeline">
          {learning.map((item, index) => (
            <article className="learning-item" key={item.id} data-reveal>
              <div className="learning-item__index">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <i />
              </div>
              <div className="learning-item__main">
                <p className="learning-status">{localize(item.status, locale)}</p>
                <h3>{typeof item.title === "string" ? item.title : localize(item.title, locale)}</h3>
                <p>{typeof item.institution === "string" ? item.institution : localize(item.institution, locale)}</p>
              </div>
              <p className="learning-detail">{localize(item.detail, locale)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
