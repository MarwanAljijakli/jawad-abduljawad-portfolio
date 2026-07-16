import { BackgroundVideo } from "./BackgroundVideo";
import { SectionHeader } from "./SectionHeader";
import { awards } from "@/content/profile";
import { localize, text, type Locale } from "@/content/site";

export function RecognitionSection({ locale }: Readonly<{ locale: Locale }>) {
  return (
    <section className="recognition-section section section--cinematic" id="recognition">
      <BackgroundVideo
        src="/media/recognition.mp4"
        poster="/media/recognition-poster.webp"
        className="recognition-media"
      />
      <div className="shell cinematic-shell">
        <SectionHeader
          locale={locale}
          index="05"
          label={text("Security & engineering results", "نتائج الأمن والهندسة")}
          title={text("Security and engineering, proven under pressure.", "أمن وهندسة تحت ضغط المنافسة.")}
          summary={text(
            "A CTF podium, a drone-engineering win and a game-jam win show the same pattern: analyze quickly, build deliberately and deliver.",
            "منصة تتويج في CTF، وفوز في هندسة الطائرات، وفوز في تحدي ألعاب؛ ثلاث تجارب تجمع سرعة التحليل ودقة البناء والتسليم.",
          )}
          tone="dark"
        />

        <div className="award-list">
          {awards.map((award, index) => (
            <article className="award-row" key={award.title} data-reveal>
              <span className="award-row__index">{String(index + 1).padStart(2, "0")}</span>
              <div className="award-row__place">
                <strong>{localize(award.place, locale)}</strong>
                <span>{locale === "ar" ? "المركز" : "PLACE"}</span>
              </div>
              <div className="award-row__copy">
                <h3>{award.title}</h3>
                <p>{localize(award.detail, locale)}</p>
              </div>
              <time>{award.year}</time>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
