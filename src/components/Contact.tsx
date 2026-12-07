import { profile } from "@/data/profile";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <Reveal>
        <p className="contact__lead">連絡はメールでお送りください。</p>
        <a className="contact__mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <ul className="contact__links">
          {profile.links.map((l) => (
            <li key={l.url}>
              <a href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label}
                <span className="sr-only">（新しいタブで開く）</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
