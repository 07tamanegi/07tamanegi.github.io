import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = { id: string; title: string; children: ReactNode };

export function Section({ id, title, children }: Props) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container section__grid">
        <Reveal className="section__head">
          <h2 id={`${id}-title`}>{title}</h2>
        </Reveal>
        <div className="section__body">{children}</div>
      </div>
    </section>
  );
}
