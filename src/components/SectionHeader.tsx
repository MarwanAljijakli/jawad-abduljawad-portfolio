import { localize, type Locale, type LocalizedText } from "@/content/site";

type SectionHeaderProps = Readonly<{
  locale: Locale;
  index: string;
  label: LocalizedText;
  title: LocalizedText;
  summary?: LocalizedText;
  tone?: "light" | "dark";
}>;

export function SectionHeader({ locale, index, label, title, summary, tone = "light" }: SectionHeaderProps) {
  return (
    <header className={`section-header section-header--${tone}`} data-reveal>
      <div className="section-header__rail">
        <span>{index}</span>
        <span>{localize(label, locale)}</span>
      </div>
      <div className="section-header__copy">
        <h2>{localize(title, locale)}</h2>
        {summary ? <p>{localize(summary, locale)}</p> : null}
      </div>
    </header>
  );
}
