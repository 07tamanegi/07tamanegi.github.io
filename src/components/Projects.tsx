import { Projects } from "@/data/projects";
import { withBase } from "@/lib/path";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <Section id="projects" title="制作実績">
      <ul className="projects">
        {projects.map((w, i) => (
          <li key={w.id}>
            <Reveal delay={(i % 2) * 80} className="projects__item">
              <article className="card">
                <div className="card__thumb">
                  {w.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={withBase(w.image)} alt={w.imageAlt ?? ""} width={1600} height={1000} loading="lazy" />
                  ) : (
                    <span className="card__placeholder" aria-hidden="true">画像を設定してください</span>
                  )}
                </div>
                <div className="card__body">
                  <p className="card__year">{w.year}</p>
                  <h3 className="card__title">
                    {w.url ? (
                      <a className="card__link" href={w.url} target="_blank" rel="noopener noreferrer">
                        {w.title}
                        <span className="sr-only">（新しいタブで開く）</span>
                      </a>
                    ) : (
                      w.title
                    )}
                  </h3>
                  <p className="card__desc">{w.description}</p>
                  <ul className="tags tags--small">
                    {w.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  {w.repo && (
                    <a className="card__repo" href={w.repo} target="_blank" rel="noopener noreferrer">
                      ソースコード<span className="sr-only">（新しいタブで開く）</span>
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
