import { useEffect } from 'react';
import useContent from '../hooks/useContent.js';
import Navbar from '../sections/Navbar.jsx';
import Hero from '../sections/Hero.jsx';
import About from '../sections/About.jsx';
import Classes from '../sections/Classes.jsx';
import Philosophy from '../sections/Philosophy.jsx';
import Testimonials from '../sections/Testimonials.jsx';
import Membership from '../sections/Membership.jsx';
import FinalCta from '../sections/FinalCta.jsx';
import Footer from '../sections/Footer.jsx';

export default function Home() {
  const { content, error, reload } = useContent();

  useEffect(() => {
    if (content) document.title = `${content.settings.studioName} — Pilates Studio`;
  }, [content]);

  if (error) {
    return (
      <div className="page-state">
        <p>{error}</p>
        <button className="pill pill-dark" type="button" onClick={reload}>Try again</button>
      </div>
    );
  }
  if (!content) {
    return <div className="page-state"><p>Loading…</p></div>;
  }

  const { hero, about, settings, classes, testimonials, plans } = content;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar settings={settings} />
      <main id="main">
        <Hero hero={hero} />
        <About about={about} />
        <Classes classes={classes} />
        <Philosophy />
        <Testimonials testimonials={testimonials} />
        <Membership plans={plans} />
        <FinalCta settings={settings} />
      </main>
      <Footer settings={settings} />
    </>
  );
}
