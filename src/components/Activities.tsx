import { activities } from "@/data/activities";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function Activities() {
  return (
    <Section id="activities" title="Activities">
      <ol className="timeline">
        {activities.map((a, i) => (
          <li key={`${a.period}-${a.title}-${i}`}>
            <Reveal delay={i * 60} className="timeline__item">
              <p className="timeline__period">{a.period}</p>
              <div>
                <h3 className="timeline__title">
                  {a.url ? (
                    <a href={a.url} target="_blank" rel="noopener noreferrer">
                      {a.title}
                      <span className="sr-only">（新しいタブで開く）</span>
                    </a>
                  ) : (
                    a.title
                  )}
                </h3>
                <p className="timeline__desc">{a.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
