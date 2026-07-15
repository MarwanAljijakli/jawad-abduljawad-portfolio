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
          label={text("Recognition", "الإنجازات")}
          title={text("Three competitions. Three podiums.", "ثلاث مسابقات، وثلاث منصات تتويج.")}
          summary={text(
            "The disciplines change—game development, flight engineering and cybersecurity—but the habit stays the same: build, test and deliver under pressure.",
            "تتغير التخصصات بين تطوير الألعاب وهندسة الطيران والأمن السيبراني، لكن العادة واحدة: بناء واختبار وتسليم تحت الضغط.",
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
