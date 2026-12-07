import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Works } from "@/components/Works";
import { Activities } from "@/components/Activities";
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
        <Skills />
        <Works />
        <Activities />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
