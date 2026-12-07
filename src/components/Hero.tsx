import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <p className="hero__role">{profile.role}</p>
        <h1 id="hero-title" className="hero__name">
          {profile.name}
        </h1>
        <div className="hero__rule" aria-hidden="true" />
        <p className="hero__tagline">{profile.tagline}</p>
        <p className="hero__intro">{profile.intro}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#about">プロフィールを見る</a>
          <a className="btn btn--ghost" href="#projects">作品を見る</a>
        </div>
      </div>
    </section>
  );
}
