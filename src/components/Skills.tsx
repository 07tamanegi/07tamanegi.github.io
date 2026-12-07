import { skills } from "@/data/skills";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <Section id="skills" title="スキル">
      <dl className="skills">
        {skills.map((g, i) => (
          <Reveal key={g.category} delay={i * 60}>
            <div className="skills__row">
              <dt>{g.category}</dt>
              <dd>
                <ul className="tags">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
