import { BackgroundVideo } from "./BackgroundVideo";
import { SectionHeader } from "./SectionHeader";
import { learning } from "@/content/profile";
import { localize, text, type Locale } from "@/content/site";

const learningOrder = {
  ejpt: 0,
  bsc: 1,
  "racing-drone": 2,
  "kaust-ai": 3,
  cs50: 4,
} satisfies Record<(typeof learning)[number]["id"], number>;

const orderedLearning = [...learning].sort((a, b) => learningOrder[a.id] - learningOrder[b.id]);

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
          label={text("Security training & systems education", "التدريب الأمني وتعليم الأنظمة")}
          title={text("The learning path starts with security and systems.", "مسار التعلم يبدأ من الأمن والأنظمة.")}
          summary={text(
            "eJPT is currently in progress, focused on networking, penetration-testing methodology and reporting—supported by Computer Science study and hands-on systems work.",
            "دراسة eJPT مستمرة حاليًا، وتركز على الشبكات ومنهجية اختبار الاختراق والتقارير، إلى جانب دراسة علوم الحاسب والعمل العملي على الأنظمة.",
          )}
          tone="dark"
        />

        <div className="learning-timeline">
          {orderedLearning.map((item, index) => (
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
