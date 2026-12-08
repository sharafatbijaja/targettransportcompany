import type { Locale } from "@/lib/content";

export function QuickAnswer({
  locale,
  answer,
}: {
  locale: Locale;
  answer: string;
}) {
  return (
    <section className="content-section quick-answer-section">
      <div className="container">
        <article className="info-card quick-answer-card">
          <span className="section-eyebrow">
            {locale === "ar" ? "إجابة سريعة" : "Quick answer"}
          </span>
          <h2>{locale === "ar" ? "ملخص الخدمة" : "Service summary"}</h2>
          <p>{answer}</p>
        </article>
      </div>
    </section>
  );
}
