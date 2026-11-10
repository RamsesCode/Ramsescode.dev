import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/typography/section-heading";
import { experience } from "@/data/experience";
import type { Experience } from "@/types/portfolio";
import { ExperienceEntries } from "./experience-entries";
import styles from "./experience.module.css";

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function ExperienceDates({
  startDate,
  endDate,
}: Pick<Experience, "startDate" | "endDate">) {
  if (!startDate) return null;
  return (
    <p className={styles.dates}>
      <time dateTime={startDate}>
        {monthFormatter.format(new Date(`${startDate}-01T00:00:00Z`))}
      </time>
      <span aria-hidden="true"> — </span>
      <span className="visually-hidden"> to </span>
      {endDate ? (
        <time dateTime={endDate}>
          {monthFormatter.format(new Date(`${endDate}-01T00:00:00Z`))}
        </time>
      ) : (
        "Present"
      )}
    </p>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section experience-section"
      aria-labelledby="experience-heading"
    >
      <Container>
        <SectionHeading
          id="experience-heading"
          number="03"
          label="Experience"
          title="Professional experience."
        />
        <ExperienceEntries>
          {experience
            .filter((item) => item.status === "published")
            .map((item, index) => (
              <li key={item.id}>
                <article
                  className={styles.entry}
                  data-emphasis={item.emphasis}
                  data-experience-entry
                  aria-labelledby={`${item.id}-heading`}
                >
                  <div className={styles.surface} data-experience-surface>
                    <header className={styles.header}>
                      <div className={styles.identity}>
                        <span className={styles.index} aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <p className={styles.role}>{item.role}</p>
                          <h3 className={styles.company} id={`${item.id}-heading`}>
                            {item.company}
                          </h3>
                        </div>
                      </div>
                      <div className={styles.tenure}>
                        {item.emphasis === "featured" && (
                          <span className={styles.latest}>Most recent role</span>
                        )}
                        <ExperienceDates
                          startDate={item.startDate}
                          endDate={item.endDate}
                        />
                      </div>
                    </header>
                    <div className={styles.details}>
                      <div className={styles.work}>
                        <p className={styles.description}>{item.description}</p>
                        <ul
                          className={styles.highlights}
                          role="list"
                          aria-label="Selected contributions"
                        >
                          {item.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                        </ul>
                      </div>
                      {item.impact && (
                        <aside
                          className={styles.impact}
                          aria-label={`Impact at ${item.company}`}
                        >
                          <p className={styles.impactEyebrow}>Impact</p>
                          <p
                            className={styles.impactValue}
                            data-impact-value
                            data-count-from={item.impact.countFrom ?? 0}
                            data-count-duration={item.impact.countDuration ?? 1.6}
                          >
                            {item.impact.value}
                          </p>
                          <p className={styles.impactLabel}>{item.impact.label}</p>
                          <p className={styles.impactContext}>{item.impact.context}</p>
                          {item.impact.languages && (
                            <ol
                              className={styles.languages}
                              aria-label="Languages, in the order they were added"
                            >
                              {item.impact.languages.map((language, languageIndex) => (
                                <li key={language} data-language-item>
                                  <span aria-hidden="true">
                                    {String(languageIndex + 1).padStart(2, "0")}
                                  </span>
                                  {language}
                                </li>
                              ))}
                            </ol>
                          )}
                        </aside>
                      )}
                    </div>
                    <div className={styles.stack}>
                      <span className={styles.stackLabel}>
                        {item.emphasis === "compact" ? "Focus areas" : "Technologies"}
                      </span>
                      <ul
                        className={`tag-list ${styles.technologies}`}
                        role="list"
                        aria-label={`${item.company} technologies and focus areas`}
                      >
                        {item.technologies.map((technology) => (
                          <li key={technology}>{technology}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </li>
            ))}
        </ExperienceEntries>
      </Container>
    </section>
  );
}
