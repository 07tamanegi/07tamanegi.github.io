import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">本文へスキップ</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
