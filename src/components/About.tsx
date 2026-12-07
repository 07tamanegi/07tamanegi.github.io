import { profile } from "@/data/profile";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <Section id="about" title="Profile">
      <Reveal>
        <div className="prose">
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Reveal>
      <Reveal delay={80}>
        <dl className="facts">
          {profile.facts.map((f) => (
            <div key={f.label} className="facts__row">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
